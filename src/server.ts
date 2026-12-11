import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import {asc, count, desc, eq, sql} from 'drizzle-orm';
import express from 'express';
import crypto from 'node:crypto';
import {join} from 'node:path';
import {db, withDbRetry} from './db/index';
import {
  articles,
  auditLogs,
  clientReviews,
  inquiries,
  mediaAssets,
  newsletterSubscribers,
  pageViews,
  products,
  projects,
  services,
  siteConfigs,
  teamMembers,
  users,
} from './db/schema';
import {ensureSeeded} from './db/seed';
import {
  AdminRole,
  AuthRequest,
  createAdminSessionToken,
  rateLimit,
  requireAuth,
  requireRole,
} from './middleware/auth';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({limit: '2mb'}));

function isSafeUrl(url: string | undefined): boolean {
  if (!url) return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeCsvCell(value: string): string {
  const safe = String(value ?? '').replace(/"/g, '""');
  return `"${safe}"`;
}

async function writeAuditLog(
  req: AuthRequest,
  action: string,
  entityType: string,
  entityId: string | number,
  details: string,
) {
  try {
    await db.insert(auditLogs).values({
      actorEmail: req.adminRecord?.email || req.user?.email || 'system',
      actorUid: req.adminRecord?.uid || req.user?.uid || 'system',
      action,
      entityType,
      entityId: String(entityId),
      details,
    });
  } catch (err) {
    console.error('Audit log insert failed:', err);
  }
}

// ============================================================================
// SEO: Dynamic Sitemap.xml & Robots.txt
// ============================================================================

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain');
  res.send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /api/admin',
      'Sitemap: /sitemap.xml',
    ].join('\n'),
  );
});

app.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = `${req.protocol}://${req.get('host') || 'synkronis.com'}`;
    const [svcRows, projRows, prodRows] = await withDbRetry(async () => {
      await ensureSeeded();
      return Promise.all([
        db.select().from(services),
        db.select().from(projects),
        db.select().from(products),
      ]);
    });

    const staticPaths = [
      '',
      '/services',
      '/portfolio',
      '/digital-products',
      '/about',
      '/contact',
      '/start-project',
      '/faq',
      '/privacy-policy',
      '/terms',
      '/cookie-policy',
    ];

    const urls: string[] = [];
    for (const lang of ['en', 'fr']) {
      for (const path of staticPaths) {
        urls.push(`${baseUrl}/${lang}${path}`);
      }
    }
    for (const s of svcRows) {
      if (s.publishedEn) urls.push(`${baseUrl}/en/services/${s.slug}`);
      if (s.publishedFr) urls.push(`${baseUrl}/fr/services/${s.slug}`);
    }
    for (const p of projRows) {
      if (p.publishedEn) urls.push(`${baseUrl}/en/portfolio/${p.slug}`);
      if (p.publishedFr) urls.push(`${baseUrl}/fr/portfolio/${p.slug}`);
    }
    for (const pr of prodRows) {
      if (pr.publishedEn) urls.push(`${baseUrl}/en/digital-products/${pr.slug}`);
      if (pr.publishedFr) urls.push(`${baseUrl}/fr/digital-products/${pr.slug}`);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc></url>`)
      .join('\n')}\n</urlset>`;

    res.type('application/xml').send(xml);
  } catch (error) {
    console.error('Sitemap generation failed:', error);
    res.status(500).send('Unable to generate sitemap');
  }
});

// ============================================================================
// PUBLIC API ROUTES
// ============================================================================

app.get('/api/public/bootstrap', async (_req, res) => {
  try {
    const [svcRows, projRows, prodRows, reviewRows, configRows] =
      await withDbRetry(async () => {
        await ensureSeeded();
        return Promise.all([
          db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id)),
          db.select().from(projects).orderBy(desc(projects.featured), desc(projects.id)),
          db.select().from(products).orderBy(desc(products.featured), asc(products.id)),
          db
            .select()
            .from(clientReviews)
            .orderBy(desc(clientReviews.featured), asc(clientReviews.sortOrder), desc(clientReviews.id)),
          db.select().from(siteConfigs),
        ]);
      });

    const configMap: Record<string, unknown> = {};
    for (const row of configRows) {
      configMap[row.key] = row.data;
    }

    res.json({
      services: svcRows,
      projects: projRows,
      products: prodRows,
      articles: [],
      reviews: reviewRows.filter((r) => r.published),
      settings: configMap['settings'] || {},
      homepage: configMap['homepage'] || {},
      faqs: (configMap['faqs'] as {items?: unknown[]} | undefined)?.items || [],
    });
  } catch (error) {
    console.error('Public bootstrap failed:', error);
    res.status(500).json({error: 'Failed to load website content.'});
  }
});

app.get('/api/public/search', async (req, res) => {
  try {
    const query = String(req.query['q'] || '').trim().toLowerCase();
    const lang = req.query['lang'] === 'fr' ? 'fr' : 'en';
    if (!query || query.length < 2) {
      res.json({services: [], projects: [], products: [], articles: []});
      return;
    }

    const [svcRows, projRows, prodRows] = await withDbRetry(async () => {
      await ensureSeeded();
      return Promise.all([
        db.select().from(services),
        db.select().from(projects),
        db.select().from(products),
      ]);
    });

    const getTr = <T extends object>(
      translations: Partial<Record<'en' | 'fr', T>> | null | undefined,
    ): Partial<T> => {
      const alt = lang === 'fr' ? 'en' : 'fr';
      return translations?.[lang] ?? translations?.[alt] ?? {};
    };

    const matchService = svcRows
      .filter((s) => (lang === 'fr' ? s.publishedFr : s.publishedEn))
      .filter((s) => {
        const t = getTr(s.translations);
        const techs = Array.isArray(s.technologies) ? s.technologies : [];
        return (
          String(t.title || '').toLowerCase().includes(query) ||
          String(t.summary || '').toLowerCase().includes(query) ||
          String(t.tagline || '').toLowerCase().includes(query) ||
          String(s.category || '').toLowerCase().includes(query) ||
          techs.some((tech) => String(tech || '').toLowerCase().includes(query))
        );
      })
      .map((s) => {
        const t = getTr(s.translations);
        return {
          slug: s.slug,
          title: String(t.title || s.slug),
          subtitle: String(t.tagline || t.summary || ''),
          category: String(s.category || ''),
        };
      });

    const matchProject = projRows
      .filter((p) => (lang === 'fr' ? p.publishedFr : p.publishedEn))
      .filter((p) => {
        const t = getTr(p.translations);
        return (
          String(t.title || '').toLowerCase().includes(query) ||
          String(t.shortDesc || '').toLowerCase().includes(query) ||
          String(p.category || '').toLowerCase().includes(query)
        );
      })
      .map((p) => {
        const t = getTr(p.translations);
        return {
          slug: p.slug,
          title: String(t.title || p.slug),
          subtitle: String(t.shortDesc || ''),
          category: String(p.category || ''),
        };
      });

    const matchProduct = prodRows
      .filter((pr) => (lang === 'fr' ? pr.publishedFr : pr.publishedEn))
      .filter((pr) => {
        const t = getTr(pr.translations);
        return (
          String(t.title || '').toLowerCase().includes(query) ||
          String(t.shortDesc || '').toLowerCase().includes(query) ||
          String(t.tagline || '').toLowerCase().includes(query) ||
          String(pr.category || '').toLowerCase().includes(query)
        );
      })
      .map((pr) => {
        const t = getTr(pr.translations);
        return {
          slug: pr.slug,
          title: String(t.title || pr.slug),
          subtitle: String(t.tagline || t.shortDesc || ''),
          category: String(pr.category || ''),
        };
      });

    res.json({
      services: matchService.slice(0, 5),
      projects: matchProject.slice(0, 5),
      products: matchProduct.slice(0, 5),
      articles: [],
    });
  } catch (error) {
    console.error('Public search failed:', error);
    res.status(500).json({error: 'Search failed.'});
  }
});

app.post(
  '/api/public/inquiries',
  rateLimit(10, 60_000),
  async (req, res) => {
    try {
      await ensureSeeded();
      const body = req.body as Record<string, unknown>;
      const kind = body['kind'] === 'project' ? 'project' : 'contact';
      const name = String(body['name'] || '').trim();
      const email = String(body['email'] || '').trim().toLowerCase();
      const phone = String(body['phone'] || '').trim().slice(0, 40);
      const company = String(body['company'] || '').trim().slice(0, 120);
      const subject = String(body['subject'] || '').trim().slice(0, 120);
      const serviceType = String(body['serviceType'] || subject || '').trim().slice(0, 120);
      const budget = String(body['budget'] || '').trim().slice(0, 80);
      const timeline = String(body['timeline'] || '').trim().slice(0, 80);
      const message = String(body['message'] || '').trim();
      const language = body['language'] === 'fr' ? 'fr' : 'en';

      if (!name || name.length < 2 || name.length > 120) {
        res.status(400).json({error: 'Please provide a valid name.'});
        return;
      }
      if (!isValidEmail(email)) {
        res.status(400).json({error: 'Please provide a valid email address.'});
        return;
      }
      if (!message || message.length < 10 || message.length > 4000) {
        res.status(400).json({
          error: 'Please enter a message of at least 10 characters.',
        });
        return;
      }

      const [inserted] = await withDbRetry(async () => {
        await ensureSeeded();
        return db
          .insert(inquiries)
          .values({
            kind,
            name,
            email,
            phone,
            company,
            serviceType,
            budget,
            timeline,
            message,
            language,
            status: 'New',
          })
          .returning({id: inquiries.id});
      });

      res.status(201).json({ok: true, id: inserted.id});
    } catch (error) {
      console.error('Inquiry submission failed:', error);
      res.status(500).json({error: 'Could not submit your inquiry.'});
    }
  },
);

app.post(
  '/api/public/reviews',
  rateLimit(6, 60_000),
  async (req, res) => {
    try {
      await ensureSeeded();
      const body = req.body as Record<string, unknown>;
      const clientName = String(body['clientName'] || '').trim().slice(0, 120);
      const company = String(body['company'] || '').trim().slice(0, 120);
      const role = String(body['role'] || '').trim().slice(0, 120);
      const projectOrService = String(body['projectOrService'] || '').trim().slice(0, 120);
      const quote = String(body['quote'] || '').trim().slice(0, 1500);
      const rawRating = Number(body['rating'] ?? 5);
      const rating = Number.isFinite(rawRating)
        ? Math.max(1, Math.min(5, Math.round(rawRating)))
        : 5;

      if (!clientName || clientName.length < 2) {
        res.status(400).json({error: 'Please enter your name.'});
        return;
      }
      if (!quote || quote.length < 10) {
        res.status(400).json({error: 'Please enter a review of at least 10 characters.'});
        return;
      }

      const [created] = await withDbRetry(async () => {
        await ensureSeeded();
        return db
          .insert(clientReviews)
          .values({
            clientName,
            company,
            roleEn: role,
            roleFr: role,
            projectOrService,
            rating,
            quoteEn: quote,
            quoteFr: quote,
            avatarUrl: '',
            published: true,
            featured: true,
            sortOrder: 0,
          })
          .returning();
      });

      res.status(201).json({ok: true, id: created.id, review: created});
    } catch (error) {
      console.error('Public review submission failed:', error);
      res.status(500).json({error: 'Could not submit your review.'});
    }
  },
);

app.post(
  '/api/public/newsletter',
  rateLimit(10, 60_000),
  async (req, res) => {
    try {
      await ensureSeeded();
      const body = req.body as Record<string, unknown>;
      const email = String(body['email'] || '').trim().toLowerCase();
      const language = body['language'] === 'fr' ? 'fr' : 'en';
      if (!isValidEmail(email)) {
        res.status(400).json({error: 'Invalid email address.'});
        return;
      }
      await withDbRetry(async () => {
        await ensureSeeded();
        return db
          .insert(newsletterSubscribers)
          .values({email, language})
          .onConflictDoNothing();
      });
      res.status(201).json({ok: true});
    } catch (error) {
      console.error('Newsletter subscription failed:', error);
      res.status(500).json({error: 'Subscription failed.'});
    }
  },
);

app.post('/api/public/analytics/view', rateLimit(60, 60_000), async (req, res) => {
  try {
    await ensureSeeded();
    const body = req.body as Record<string, unknown>;
    const path = String(body['path'] || '/').slice(0, 200);
    if (path.startsWith('/admin')) {
      res.json({ok: true});
      return;
    }
    const language = body['language'] === 'fr' ? 'fr' : 'en';
    const entityType = String(body['entityType'] || 'page').slice(0, 40);
    const entitySlug = String(body['entitySlug'] || '').slice(0, 120);
    const referrer = String(body['referrer'] || 'direct').slice(0, 120);

    await db.insert(pageViews).values({
      path,
      language,
      entityType,
      entitySlug,
      referrer,
    });
    res.status(201).json({ok: true});
  } catch (error) {
    console.error('Page view log failed:', error);
    res.status(200).json({ok: false});
  }
});

// ============================================================================
// ADMIN API ROUTES (Protected by Credentials Session or Firebase Auth + RBAC)
// ============================================================================

function timingSafeEqualSha256(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyScryptHash(passcode: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

app.get('/api/admin/auth-status', async (_req, res) => {
  try {
    await ensureSeeded();
    const [row] = await db
      .select()
      .from(siteConfigs)
      .where(eq(siteConfigs.key, 'admin_credentials'))
      .limit(1);
    const data = row?.data as {username?: string; passwordHash?: string} | undefined;
    res.json({claimed: Boolean(data?.username && data?.passwordHash)});
  } catch (error) {
    console.error('Auth status check failed:', error);
    res.json({claimed: true});
  }
});

app.post('/api/admin/login', rateLimit(10, 60_000), async (req, res) => {
  try {
    await ensureSeeded();
    const body = req.body as Record<string, unknown>;
    const username = String(body['username'] || '').trim().slice(0, 128);
    const passcode = String(body['passcode'] || '').slice(0, 128);

    if (!username || !passcode) {
      res.status(400).json({error: 'Identifiant et code requis.'});
      return;
    }

    const [row] = await db
      .select()
      .from(siteConfigs)
      .where(eq(siteConfigs.key, 'admin_credentials'))
      .limit(1);
    const creds = row?.data as {username?: string; passwordHash?: string} | undefined;
    if (!creds?.username || !creds?.passwordHash) {
      res.status(403).json({
        error: 'Configuration requise : définissez les identifiants administrateur.',
      });
      return;
    }
    const ok =
      timingSafeEqualSha256(username, creds.username) &&
      verifyScryptHash(passcode, creds.passwordHash);
    if (!ok) {
      res.status(401).json({error: 'Identifiant ou code incorrect.'});
      return;
    }

    const token = createAdminSessionToken(username);
    const admin = {
      id: 0,
      uid: `local-admin:${username}`,
      email: 'admin@synkronis.com',
      name: username,
      role: 'super_admin' as const,
      active: true,
    };
    await db
      .insert(auditLogs)
      .values({
        actorEmail: admin.email,
        actorUid: admin.uid,
        action: 'LOGIN',
        entityType: 'admin_session',
        entityId: username,
        details: `Admin login via credentials (${username})`,
      })
      .catch(() => undefined);

    res.json({token, admin});
  } catch (error) {
    console.error('Admin login failed:', error);
    res.status(500).json({error: 'Authentication failed.'});
  }
});

app.post('/api/admin/setup', rateLimit(5, 60_000), async (req, res) => {
  try {
    await ensureSeeded();

    const [existing] = await db
      .select()
      .from(siteConfigs)
      .where(eq(siteConfigs.key, 'admin_credentials'))
      .limit(1);
    const existingData = existing?.data as
      | {username?: string; passwordHash?: string}
      | undefined;
    if (existingData?.username && existingData?.passwordHash) {
      res.status(403).json({error: 'Admin access is already claimed.'});
      return;
    }

    const body = req.body as Record<string, unknown>;
    const username = String(body['username'] || '').trim().slice(0, 128);
    const passcode = String(body['passcode'] || '').slice(0, 128);

    if (username.length < 3 || passcode.length < 6) {
      res.status(400).json({
        error: 'Username must be at least 3 chars and code at least 6 chars.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');

    await db
      .insert(siteConfigs)
      .values({
        key: 'admin_credentials',
        data: {username, passwordHash: `${salt}:${hash}`},
        updatedAt: new Date(),
      })
      .onConflictDoNothing();

    const token = createAdminSessionToken(username);
    const admin = {
      id: 0,
      uid: `local-admin:${username}`,
      email: 'admin@synkronis.com',
      name: username,
      role: 'super_admin' as const,
      active: true,
    };
    res.status(201).json({token, admin});
  } catch (error) {
    console.error('Admin initial setup failed:', error);
    res.status(500).json({error: 'Setup failed.'});
  }
});

app.get('/api/admin/me', requireAuth, async (req: AuthRequest, res) => {
  await ensureSeeded();
  res.json({admin: req.adminRecord});
});

app.get('/api/admin/dashboard', requireAuth, async (_req: AuthRequest, res) => {
  try {
    await ensureSeeded();
    const [
      svcRows,
      projRows,
      prodRows,
      reviewRows,
      inqRows,
      mediaRows,
      recentAudits,
      viewCountRow,
    ] = await Promise.all([
      db.select().from(services),
      db.select().from(projects),
      db.select().from(products),
      db.select().from(clientReviews),
      db.select().from(inquiries).orderBy(desc(inquiries.createdAt)),
      db.select({value: count()}).from(mediaAssets),
      db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(12),
      db.select({value: count()}).from(pageViews),
    ]);

    const draftsCount =
      svcRows.filter((s) => !s.publishedEn || !s.publishedFr).length +
      projRows.filter((p) => !p.publishedEn || !p.publishedFr).length +
      prodRows.filter((pr) => !pr.publishedEn || !pr.publishedFr).length +
      reviewRows.filter((r) => !r.published).length;

    res.json({
      stats: {
        publishedServices: svcRows.filter((s) => s.publishedEn || s.publishedFr).length,
        publishedProjects: projRows.filter((p) => p.publishedEn || p.publishedFr).length,
        publishedProducts: prodRows.filter((pr) => pr.publishedEn || pr.publishedFr).length,
        publishedArticles: 0,
        publishedReviews: reviewRows.filter((r) => r.published).length,
        pendingReviews: reviewRows.filter((r) => !r.published).length,
        contactMessages: inqRows.filter((i) => i.kind === 'contact').length,
        projectInquiries: inqRows.filter((i) => i.kind === 'project').length,
        newInquiries: inqRows.filter((i) => i.status === 'New').length,
        draftsCount,
        mediaCount: Number(mediaRows[0]?.value || 0),
        totalViews: Number(viewCountRow[0]?.value || 0),
      },
      recentActivity: recentAudits,
      recentInquiries: inqRows.slice(0, 6),
    });
  } catch (error) {
    console.error('Admin dashboard fetch failed:', error);
    res.status(500).json({error: 'Failed to load dashboard metrics.'});
  }
});

// --- Services CRUD ---
app.get('/api/admin/services', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(services)
      .orderBy(asc(services.sortOrder), asc(services.id));
    res.json(rows);
  } catch (error) {
    console.error('Failed to list services:', error);
    res.status(500).json({error: 'Failed to load services.'});
  }
});

app.post(
  '/api/admin/services',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      const slug = sanitizeSlug(b.slug || b.translations?.en?.title || `service-${Date.now()}`);
      if (!isSafeUrl(b.coverImage)) {
        res.status(400).json({error: 'Invalid cover image URL.'});
        return;
      }
      const [created] = await db
        .insert(services)
        .values({
          slug,
          category: String(b.category || 'Engineering'),
          icon: String(b.icon || 'code'),
          coverImage: String(b.coverImage || '/src/assets/images/hero_synkron_architecture_1795465447035.jpg'),
          technologies: Array.isArray(b.technologies) ? b.technologies : [],
          relatedProjectSlugs: Array.isArray(b.relatedProjectSlugs) ? b.relatedProjectSlugs : [],
          sortOrder: Number(b.sortOrder || 0),
          featured: Boolean(b.featured),
          publishedEn: b.publishedEn !== false,
          publishedFr: b.publishedFr !== false,
          translations: b.translations,
        })
        .returning();
      await writeAuditLog(req, 'CREATE', 'service', created.id, `Created service ${created.slug}`);
      res.status(201).json(created);
    } catch (error) {
      console.error('Create service failed:', error);
      res.status(400).json({error: 'Failed to create service (slug may already exist).'});
    }
  },
);

app.put(
  '/api/admin/services/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor', 'translator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      if (!isSafeUrl(b.coverImage)) {
        res.status(400).json({error: 'Invalid cover image URL.'});
        return;
      }
      const [updated] = await db
        .update(services)
        .set({
          slug: sanitizeSlug(b.slug),
          category: String(b.category || 'Engineering'),
          icon: String(b.icon || 'code'),
          coverImage: String(b.coverImage || ''),
          technologies: Array.isArray(b.technologies) ? b.technologies : [],
          relatedProjectSlugs: Array.isArray(b.relatedProjectSlugs) ? b.relatedProjectSlugs : [],
          sortOrder: Number(b.sortOrder || 0),
          featured: Boolean(b.featured),
          publishedEn: Boolean(b.publishedEn),
          publishedFr: Boolean(b.publishedFr),
          translations: b.translations,
          updatedAt: new Date(),
        })
        .where(eq(services.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Service not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'service', id, `Updated service ${updated.slug}`);
      res.json(updated);
    } catch (error) {
      console.error('Update service failed:', error);
      res.status(400).json({error: 'Failed to update service.'});
    }
  },
);

app.delete(
  '/api/admin/services/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const [deleted] = await db
        .delete(services)
        .where(eq(services.id, id))
        .returning();
      if (!deleted) {
        res.status(404).json({error: 'Service not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'service', id, `Deleted service ${deleted.slug}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete service failed:', error);
      res.status(500).json({error: 'Failed to delete service.'});
    }
  },
);

// --- Portfolio Projects CRUD ---
app.get('/api/admin/projects', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(projects)
      .orderBy(desc(projects.featured), desc(projects.id));
    res.json(rows);
  } catch (error) {
    console.error('Failed to list projects:', error);
    res.status(500).json({error: 'Failed to load projects.'});
  }
});

app.post(
  '/api/admin/projects',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      const slug = sanitizeSlug(
        b.slug || b.translations?.en?.title || b.translations?.fr?.title || `project-${Date.now()}`,
      );
      if (!isSafeUrl(b.coverImage) || !isSafeUrl(b.videoUrl) || !isSafeUrl(b.externalUrl)) {
        res.status(400).json({error: 'Invalid media URL.'});
        return;
      }
      const [created] = await db
        .insert(projects)
        .values({
          slug,
          category: String(b.category || 'Web Applications'),
          coverImage: String(b.coverImage || '/src/assets/images/portfolio_enterprise_erp_1795465446844.jpg'),
          gallery: Array.isArray(b.gallery) ? b.gallery : [],
          externalUrl: String(b.externalUrl || ''),
          videoUrl: String(b.videoUrl || ''),
          technologies: Array.isArray(b.technologies) ? b.technologies : [],
          period: String(b.period || '2026'),
          status: String(b.status || 'Completed'),
          featured: Boolean(b.featured),
          publishedEn: b.publishedEn !== false,
          publishedFr: b.publishedFr !== false,
          translations: b.translations,
        })
        .returning();
      await writeAuditLog(req, 'CREATE', 'project', created.id, `Created project ${created.slug}`);
      res.status(201).json(created);
    } catch (error) {
      console.error('Create project failed:', error);
      res.status(400).json({error: 'Failed to create project.'});
    }
  },
);

app.put(
  '/api/admin/projects/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor', 'translator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      if (!isSafeUrl(b.coverImage) || !isSafeUrl(b.videoUrl) || !isSafeUrl(b.externalUrl)) {
        res.status(400).json({error: 'Invalid media URL.'});
        return;
      }
      const [updated] = await db
        .update(projects)
        .set({
          slug: sanitizeSlug(b.slug),
          category: String(b.category || 'Web Applications'),
          coverImage: String(b.coverImage || ''),
          gallery: Array.isArray(b.gallery) ? b.gallery : [],
          externalUrl: String(b.externalUrl || ''),
          videoUrl: String(b.videoUrl || ''),
          technologies: Array.isArray(b.technologies) ? b.technologies : [],
          period: String(b.period || '2026'),
          status: String(b.status || 'Completed'),
          featured: Boolean(b.featured),
          publishedEn: Boolean(b.publishedEn),
          publishedFr: Boolean(b.publishedFr),
          translations: b.translations,
          updatedAt: new Date(),
        })
        .where(eq(projects.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Project not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'project', id, `Updated project ${updated.slug}`);
      res.json(updated);
    } catch (error) {
      console.error('Update project failed:', error);
      res.status(400).json({error: 'Failed to update project.'});
    }
  },
);

app.delete(
  '/api/admin/projects/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const [deleted] = await db
        .delete(projects)
        .where(eq(projects.id, id))
        .returning();
      if (!deleted) {
        res.status(404).json({error: 'Project not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'project', id, `Deleted project ${deleted.slug}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete project failed:', error);
      res.status(500).json({error: 'Failed to delete project.'});
    }
  },
);

// --- Digital Products CRUD ---
app.get('/api/admin/products', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(products)
      .orderBy(desc(products.featured), asc(products.id));
    res.json(rows);
  } catch (error) {
    console.error('Failed to list products:', error);
    res.status(500).json({error: 'Failed to load products.'});
  }
});

app.post(
  '/api/admin/products',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      const slug = sanitizeSlug(
        b.slug || b.translations?.en?.title || b.translations?.fr?.title || `product-${Date.now()}`,
      );
      if (!isSafeUrl(b.coverImage) || !isSafeUrl(b.externalUrl) || !isSafeUrl(b.docsUrl)) {
        res.status(400).json({error: 'Invalid product URL.'});
        return;
      }
      const [created] = await db
        .insert(products)
        .values({
          slug,
          category: String(b.category || 'Business Software'),
          logoText: String(b.logoText || 'SY').slice(0, 4).toUpperCase(),
          coverImage: String(b.coverImage || '/src/assets/images/product_synkron_pulse_1795465448038.jpg'),
          screenshots: Array.isArray(b.screenshots) ? b.screenshots : [],
          status: String(b.status || 'Available'),
          externalUrl: String(b.externalUrl || ''),
          docsUrl: String(b.docsUrl || ''),
          featured: Boolean(b.featured),
          publishedEn: b.publishedEn !== false,
          publishedFr: b.publishedFr !== false,
          translations: b.translations,
        })
        .returning();
      await writeAuditLog(req, 'CREATE', 'product', created.id, `Created product ${created.slug}`);
      res.status(201).json(created);
    } catch (error) {
      console.error('Create product failed:', error);
      res.status(400).json({error: 'Failed to create product.'});
    }
  },
);

app.put(
  '/api/admin/products/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor', 'translator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      if (!isSafeUrl(b.coverImage) || !isSafeUrl(b.externalUrl) || !isSafeUrl(b.docsUrl)) {
        res.status(400).json({error: 'Invalid product URL.'});
        return;
      }
      const [updated] = await db
        .update(products)
        .set({
          slug: sanitizeSlug(b.slug),
          category: String(b.category || 'Business Software'),
          logoText: String(b.logoText || 'SY').slice(0, 4).toUpperCase(),
          coverImage: String(b.coverImage || ''),
          screenshots: Array.isArray(b.screenshots) ? b.screenshots : [],
          status: String(b.status || 'Available'),
          externalUrl: String(b.externalUrl || ''),
          docsUrl: String(b.docsUrl || ''),
          featured: Boolean(b.featured),
          publishedEn: Boolean(b.publishedEn),
          publishedFr: Boolean(b.publishedFr),
          translations: b.translations,
          updatedAt: new Date(),
        })
        .where(eq(products.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Product not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'product', id, `Updated product ${updated.slug}`);
      res.json(updated);
    } catch (error) {
      console.error('Update product failed:', error);
      res.status(400).json({error: 'Failed to update product.'});
    }
  },
);

app.delete(
  '/api/admin/products/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const [deleted] = await db
        .delete(products)
        .where(eq(products.id, id))
        .returning();
      if (!deleted) {
        res.status(404).json({error: 'Product not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'product', id, `Deleted product ${deleted.slug}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete product failed:', error);
      res.status(500).json({error: 'Failed to delete product.'});
    }
  },
);

// --- Insights / Articles CRUD ---
app.get('/api/admin/articles', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const rows = await db.select().from(articles).orderBy(desc(articles.publishedAt));
    res.json(rows);
  } catch (error) {
    console.error('Failed to list articles:', error);
    res.status(500).json({error: 'Failed to load articles.'});
  }
});

app.post(
  '/api/admin/articles',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      const slug = sanitizeSlug(b.slug || b.translations?.en?.title || `article-${Date.now()}`);
      if (!isSafeUrl(b.coverImage)) {
        res.status(400).json({error: 'Invalid cover image URL.'});
        return;
      }
      const [created] = await db
        .insert(articles)
        .values({
          slug,
          category: String(b.category || 'Engineering'),
          authorName: String(b.authorName || 'Synkron Editorial'),
          authorRole: String(b.authorRole || 'Engineering'),
          coverImage: String(b.coverImage || '/src/assets/images/hero_synkron_architecture_1795465447035.jpg'),
          readTimeMinutes: Number(b.readTimeMinutes || 5),
          status: String(b.status || 'published'),
          publishedAt: b.publishedAt ? new Date(b.publishedAt) : new Date(),
          publishedEn: b.publishedEn !== false,
          publishedFr: b.publishedFr !== false,
          translations: b.translations,
        })
        .returning();
      await writeAuditLog(req, 'CREATE', 'article', created.id, `Created article ${created.slug}`);
      res.status(201).json(created);
    } catch (error) {
      console.error('Create article failed:', error);
      res.status(400).json({error: 'Failed to create article.'});
    }
  },
);

app.put(
  '/api/admin/articles/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor', 'translator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      if (!isSafeUrl(b.coverImage)) {
        res.status(400).json({error: 'Invalid cover image URL.'});
        return;
      }
      const [updated] = await db
        .update(articles)
        .set({
          slug: sanitizeSlug(b.slug),
          category: String(b.category || 'Engineering'),
          authorName: String(b.authorName || 'Synkron Editorial'),
          authorRole: String(b.authorRole || 'Engineering'),
          coverImage: String(b.coverImage || ''),
          readTimeMinutes: Number(b.readTimeMinutes || 5),
          status: String(b.status || 'published'),
          publishedAt: b.publishedAt ? new Date(b.publishedAt) : new Date(),
          publishedEn: Boolean(b.publishedEn),
          publishedFr: Boolean(b.publishedFr),
          translations: b.translations,
          updatedAt: new Date(),
        })
        .where(eq(articles.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Article not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'article', id, `Updated article ${updated.slug}`);
      res.json(updated);
    } catch (error) {
      console.error('Update article failed:', error);
      res.status(400).json({error: 'Failed to update article.'});
    }
  },
);

app.delete(
  '/api/admin/articles/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const [deleted] = await db
        .delete(articles)
        .where(eq(articles.id, id))
        .returning();
      if (!deleted) {
        res.status(404).json({error: 'Article not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'article', id, `Deleted article ${deleted.slug}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete article failed:', error);
      res.status(500).json({error: 'Failed to delete article.'});
    }
  },
);

// --- Team Members CRUD ---
app.get('/api/admin/team', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(teamMembers)
      .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.id));
    res.json(rows);
  } catch (error) {
    console.error('Failed to list team:', error);
    res.status(500).json({error: 'Failed to load team members.'});
  }
});

app.post(
  '/api/admin/team',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      if (!isSafeUrl(b.photoUrl) || !isSafeUrl(b.linkedinUrl) || !isSafeUrl(b.githubUrl)) {
        res.status(400).json({error: 'Invalid profile URL.'});
        return;
      }
      const [created] = await db
        .insert(teamMembers)
        .values({
          name: String(b.name || 'Team Member'),
          photoUrl: String(b.photoUrl || ''),
          linkedinUrl: String(b.linkedinUrl || ''),
          githubUrl: String(b.githubUrl || ''),
          isPublic: b.isPublic !== false,
          sortOrder: Number(b.sortOrder || 0),
          translations: b.translations,
        })
        .returning();
      await writeAuditLog(req, 'CREATE', 'team', created.id, `Added team profile ${created.name}`);
      res.status(201).json(created);
    } catch (error) {
      console.error('Create team member failed:', error);
      res.status(400).json({error: 'Failed to create team member.'});
    }
  },
);

app.put(
  '/api/admin/team/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor', 'translator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      if (!isSafeUrl(b.photoUrl) || !isSafeUrl(b.linkedinUrl) || !isSafeUrl(b.githubUrl)) {
        res.status(400).json({error: 'Invalid profile URL.'});
        return;
      }
      const [updated] = await db
        .update(teamMembers)
        .set({
          name: String(b.name || 'Team Member'),
          photoUrl: String(b.photoUrl || ''),
          linkedinUrl: String(b.linkedinUrl || ''),
          githubUrl: String(b.githubUrl || ''),
          isPublic: Boolean(b.isPublic),
          sortOrder: Number(b.sortOrder || 0),
          translations: b.translations,
          updatedAt: new Date(),
        })
        .where(eq(teamMembers.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Team member not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'team', id, `Updated team profile ${updated.name}`);
      res.json(updated);
    } catch (error) {
      console.error('Update team member failed:', error);
      res.status(400).json({error: 'Failed to update team member.'});
    }
  },
);

app.delete(
  '/api/admin/team/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const [deleted] = await db
        .delete(teamMembers)
        .where(eq(teamMembers.id, id))
        .returning();
      if (!deleted) {
        res.status(404).json({error: 'Team member not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'team', id, `Removed team profile ${deleted.name}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete team member failed:', error);
      res.status(500).json({error: 'Failed to delete team member.'});
    }
  },
);

// --- Client Reviews CRUD ---
app.get('/api/admin/reviews', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(clientReviews)
      .orderBy(desc(clientReviews.featured), asc(clientReviews.sortOrder), desc(clientReviews.id));
    res.json(rows);
  } catch (error) {
    console.error('Failed to list reviews:', error);
    res.status(500).json({error: 'Failed to load client reviews.'});
  }
});

app.post(
  '/api/admin/reviews',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      if (!isSafeUrl(b.avatarUrl)) {
        res.status(400).json({error: 'Invalid avatar URL.'});
        return;
      }
      const rawRating = Number(b.rating ?? 5);
      const rating = Number.isFinite(rawRating)
        ? Math.max(1, Math.min(5, Math.round(rawRating)))
        : 5;
      const quoteEn = String(b.quoteEn || b.quoteFr || '').trim();
      const quoteFr = String(b.quoteFr || b.quoteEn || '').trim();
      if (!String(b.clientName || '').trim() || !quoteEn) {
        res.status(400).json({error: 'Client name and review quote are required.'});
        return;
      }
      const [created] = await db
        .insert(clientReviews)
        .values({
          clientName: String(b.clientName).trim(),
          company: String(b.company || '').trim(),
          roleEn: String(b.roleEn || b.roleFr || '').trim(),
          roleFr: String(b.roleFr || b.roleEn || '').trim(),
          projectOrService: String(b.projectOrService || '').trim(),
          rating,
          quoteEn,
          quoteFr,
          avatarUrl: String(b.avatarUrl || ''),
          published: b.published !== false,
          featured: b.featured !== false,
          sortOrder: Number(b.sortOrder || 0),
        })
        .returning();
      await writeAuditLog(req, 'CREATE', 'review', created.id, `Created review from ${created.clientName}`);
      res.status(201).json(created);
    } catch (error) {
      console.error('Create review failed:', error);
      res.status(400).json({error: 'Failed to create client review.'});
    }
  },
);

app.put(
  '/api/admin/reviews/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor', 'translator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      if (!isSafeUrl(b.avatarUrl)) {
        res.status(400).json({error: 'Invalid avatar URL.'});
        return;
      }
      const rawRating = Number(b.rating ?? 5);
      const rating = Number.isFinite(rawRating)
        ? Math.max(1, Math.min(5, Math.round(rawRating)))
        : 5;
      const [updated] = await db
        .update(clientReviews)
        .set({
          clientName: String(b.clientName || 'Client').trim(),
          company: String(b.company || '').trim(),
          roleEn: String(b.roleEn || b.roleFr || '').trim(),
          roleFr: String(b.roleFr || b.roleEn || '').trim(),
          projectOrService: String(b.projectOrService || '').trim(),
          rating,
          quoteEn: String(b.quoteEn || b.quoteFr || '').trim(),
          quoteFr: String(b.quoteFr || b.quoteEn || '').trim(),
          avatarUrl: String(b.avatarUrl || ''),
          published: Boolean(b.published),
          featured: Boolean(b.featured),
          sortOrder: Number(b.sortOrder || 0),
          updatedAt: new Date(),
        })
        .where(eq(clientReviews.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Client review not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'review', id, `Updated review from ${updated.clientName}`);
      res.json(updated);
    } catch (error) {
      console.error('Update review failed:', error);
      res.status(400).json({error: 'Failed to update client review.'});
    }
  },
);

app.delete(
  '/api/admin/reviews/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const [deleted] = await db
        .delete(clientReviews)
        .where(eq(clientReviews.id, id))
        .returning();
      if (!deleted) {
        res.status(404).json({error: 'Client review not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'review', id, `Deleted review from ${deleted.clientName}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete review failed:', error);
      res.status(500).json({error: 'Failed to delete client review.'});
    }
  },
);

// --- Inquiries & Messages ---
app.get('/api/admin/inquiries', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(inquiries)
      .orderBy(desc(inquiries.createdAt));
    res.json(rows);
  } catch (error) {
    console.error('Failed to load inquiries:', error);
    res.status(500).json({error: 'Failed to load inquiries.'});
  }
});

app.get('/api/admin/inquiries/export', requireAuth, async (_req, res) => {
  try {
    const rows = await db
      .select()
      .from(inquiries)
      .orderBy(desc(inquiries.createdAt));
    const header = [
      'ID',
      'Kind',
      'Status',
      'Name',
      'Email',
      'Phone',
      'Company',
      'Service',
      'Budget',
      'Timeline',
      'Language',
      'Assigned To',
      'Message',
      'Created At',
    ].join(',');
    const lines = rows.map((r) =>
      [
        r.id,
        r.kind,
        r.status,
        r.name,
        r.email,
        r.phone,
        r.company,
        r.serviceType,
        r.budget,
        r.timeline,
        r.language,
        r.assignedTo,
        r.message,
        r.createdAt.toISOString(),
      ]
        .map((c) => escapeCsvCell(String(c)))
        .join(','),
    );
    res
      .header('Content-Type', 'text/csv; charset=utf-8')
      .header('Content-Disposition', 'attachment; filename="synkron-inquiries.csv"')
      .send([header, ...lines].join('\n'));
  } catch (error) {
    console.error('CSV export failed:', error);
    res.status(500).json({error: 'Export failed.'});
  }
});

app.patch(
  '/api/admin/inquiries/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      const allowedStatuses = [
        'New',
        'Read',
        'In Progress',
        'Replied',
        'Closed',
        'Archived',
      ];
      const status = allowedStatuses.includes(b.status) ? b.status : undefined;
      const [updated] = await db
        .update(inquiries)
        .set({
          ...(status ? {status} : {}),
          ...(typeof b.internalNotes === 'string'
            ? {internalNotes: b.internalNotes}
            : {}),
          ...(typeof b.assignedTo === 'string'
            ? {assignedTo: b.assignedTo}
            : {}),
          updatedAt: new Date(),
        })
        .where(eq(inquiries.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Inquiry not found.'});
        return;
      }
      await writeAuditLog(
        req,
        'UPDATE',
        'inquiry',
        id,
        `Updated inquiry #${id} status to ${updated.status}`,
      );
      res.json(updated);
    } catch (error) {
      console.error('Update inquiry failed:', error);
      res.status(400).json({error: 'Failed to update inquiry.'});
    }
  },
);

app.delete(
  '/api/admin/inquiries/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const [deleted] = await db
        .delete(inquiries)
        .where(eq(inquiries.id, id))
        .returning();
      if (!deleted) {
        res.status(404).json({error: 'Inquiry not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'inquiry', id, `Deleted inquiry #${id}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete inquiry failed:', error);
      res.status(500).json({error: 'Failed to delete inquiry.'});
    }
  },
);

// --- Media Library ---
app.get('/api/admin/media', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const [assets, svcRows, projRows, prodRows, artRows] = await Promise.all([
      db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt)),
      db.select({slug: services.slug, coverImage: services.coverImage}).from(services),
      db
        .select({
          slug: projects.slug,
          coverImage: projects.coverImage,
          gallery: projects.gallery,
        })
        .from(projects),
      db
        .select({
          slug: products.slug,
          coverImage: products.coverImage,
          screenshots: products.screenshots,
        })
        .from(products),
      db.select({slug: articles.slug, coverImage: articles.coverImage}).from(articles),
    ]);

    const enriched = assets.map((asset) => {
      const usedIn: string[] = [];
      for (const s of svcRows) {
        if (s.coverImage === asset.url) usedIn.push(`Service: ${s.slug}`);
      }
      for (const p of projRows) {
        if (p.coverImage === asset.url || p.gallery.includes(asset.url)) {
          usedIn.push(`Project: ${p.slug}`);
        }
      }
      for (const pr of prodRows) {
        if (pr.coverImage === asset.url || pr.screenshots.includes(asset.url)) {
          usedIn.push(`Product: ${pr.slug}`);
        }
      }
      for (const a of artRows) {
        if (a.coverImage === asset.url) usedIn.push(`Article: ${a.slug}`);
      }
      return {...asset, usedIn};
    });

    res.json(enriched);
  } catch (error) {
    console.error('Failed to load media library:', error);
    res.status(500).json({error: 'Failed to load media library.'});
  }
});

app.post(
  '/api/admin/media',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      const url = String(b.url || '').trim();
      if (!url || !isSafeUrl(url)) {
        res.status(400).json({error: 'Valid http(s) or relative asset URL required.'});
        return;
      }
      const [created] = await db
        .insert(mediaAssets)
        .values({
          title: String(b.title || 'Untitled Asset'),
          url,
          folder: String(b.folder || 'general'),
          mimeType: String(b.mimeType || 'image/jpeg'),
          sizeLabel: String(b.sizeLabel || 'External / Local'),
          altEn: String(b.altEn || ''),
          altFr: String(b.altFr || ''),
        })
        .returning();
      await writeAuditLog(req, 'CREATE', 'media', created.id, `Added media ${created.title}`);
      res.status(201).json({...created, usedIn: []});
    } catch (error) {
      console.error('Create media failed:', error);
      res.status(400).json({error: 'Failed to add media asset.'});
    }
  },
);

app.put(
  '/api/admin/media/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor', 'translator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      if (!isSafeUrl(b.url)) {
        res.status(400).json({error: 'Invalid URL.'});
        return;
      }
      const [updated] = await db
        .update(mediaAssets)
        .set({
          title: String(b.title || 'Untitled Asset'),
          url: String(b.url),
          folder: String(b.folder || 'general'),
          altEn: String(b.altEn || ''),
          altFr: String(b.altFr || ''),
        })
        .where(eq(mediaAssets.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'Media asset not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'media', id, `Updated media ${updated.title}`);
      res.json(updated);
    } catch (error) {
      console.error('Update media failed:', error);
      res.status(400).json({error: 'Failed to update media asset.'});
    }
  },
);

app.delete(
  '/api/admin/media/:id',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const force = req.query['force'] === 'true';
      const [asset] = await db
        .select()
        .from(mediaAssets)
        .where(eq(mediaAssets.id, id))
        .limit(1);
      if (!asset) {
        res.status(404).json({error: 'Media asset not found.'});
        return;
      }

      if (!force) {
        const [svcRows, projRows, prodRows, artRows] = await Promise.all([
          db.select({slug: services.slug, coverImage: services.coverImage}).from(services),
          db.select({slug: projects.slug, coverImage: projects.coverImage}).from(projects),
          db.select({slug: products.slug, coverImage: products.coverImage}).from(products),
          db.select({slug: articles.slug, coverImage: articles.coverImage}).from(articles),
        ]);
        const deps: string[] = [];
        svcRows.forEach((s) => s.coverImage === asset.url && deps.push(`Service:${s.slug}`));
        projRows.forEach((p) => p.coverImage === asset.url && deps.push(`Project:${p.slug}`));
        prodRows.forEach((pr) => pr.coverImage === asset.url && deps.push(`Product:${pr.slug}`));
        artRows.forEach((a) => a.coverImage === asset.url && deps.push(`Article:${a.slug}`));
        if (deps.length > 0) {
          res.status(409).json({
            error: 'Media asset is currently referenced in live content.',
            dependencies: deps,
          });
          return;
        }
      }

      await db.delete(mediaAssets).where(eq(mediaAssets.id, id));
      await writeAuditLog(req, 'DELETE', 'media', id, `Deleted media ${asset.title}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete media failed:', error);
      res.status(500).json({error: 'Failed to delete media asset.'});
    }
  },
);

// --- Site Configs (homepage, settings, faqs) ---
app.get('/api/admin/configs/:key', requireAuth, async (req, res) => {
  try {
    await ensureSeeded();
    const key = String(req.params['key']);
    if (!['homepage', 'settings', 'faqs'].includes(key)) {
      res.status(400).json({error: 'Invalid config key.'});
      return;
    }
    const [row] = await db
      .select()
      .from(siteConfigs)
      .where(eq(siteConfigs.key, key))
      .limit(1);
    res.json(row?.data || {});
  } catch (error) {
    console.error('Get config failed:', error);
    res.status(500).json({error: 'Failed to load configuration.'});
  }
});

app.put(
  '/api/admin/configs/:key',
  requireAuth,
  requireRole(['super_admin', 'administrator', 'editor']),
  async (req: AuthRequest, res) => {
    try {
      const key = String(req.params['key']);
      if (!['homepage', 'settings', 'faqs'].includes(key)) {
        res.status(400).json({error: 'Invalid config key.'});
        return;
      }
      const data = req.body as Record<string, unknown>;
      await db
        .insert(siteConfigs)
        .values({key, data, updatedAt: new Date()})
        .onConflictDoUpdate({
          target: siteConfigs.key,
          set: {data, updatedAt: new Date()},
        });
      await writeAuditLog(req, 'UPDATE', 'config', key, `Updated ${key} configuration`);
      res.json({ok: true, data});
    } catch (error) {
      console.error('Update config failed:', error);
      res.status(400).json({error: 'Failed to save configuration.'});
    }
  },
);

// --- Analytics ---
app.get('/api/admin/analytics', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const [views, inqCountRows, langCounts, topPages, topEntities] = await Promise.all([
      db.select({value: count()}).from(pageViews),
      db.select({value: count()}).from(inquiries),
      db
        .select({
          language: pageViews.language,
          views: count(),
        })
        .from(pageViews)
        .groupBy(pageViews.language),
      db
        .select({
          path: pageViews.path,
          views: count(),
        })
        .from(pageViews)
        .groupBy(pageViews.path)
        .orderBy(desc(sql`count(*)`))
        .limit(10),
      db
        .select({
          entityType: pageViews.entityType,
          entitySlug: pageViews.entitySlug,
          views: count(),
        })
        .from(pageViews)
        .groupBy(pageViews.entityType, pageViews.entitySlug)
        .orderBy(desc(sql`count(*)`))
        .limit(15),
    ]);

    const totalViews = Number(views[0]?.value || 0);
    const totalInquiries = Number(inqCountRows[0]?.value || 0);

    res.json({
      totalViews,
      totalInquiries,
      conversionRate:
        totalViews > 0 ? Number(((totalInquiries / totalViews) * 100).toFixed(2)) : 0,
      languages: langCounts.map((l) => ({
        language: l.language,
        views: Number(l.views),
      })),
      topPages: topPages.map((p) => ({path: p.path, views: Number(p.views)})),
      topEntities: topEntities
        .filter((e) => e.entitySlug)
        .map((e) => ({
          entityType: e.entityType,
          entitySlug: e.entitySlug,
          views: Number(e.views),
        })),
    });
  } catch (error) {
    console.error('Analytics fetch failed:', error);
    res.status(500).json({error: 'Failed to load analytics.'});
  }
});

// --- Security, Users & Audit Logs ---
app.get(
  '/api/admin/users',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (_req, res) => {
    try {
      const rows = await db.select().from(users).orderBy(asc(users.id));
      res.json(rows);
    } catch (error) {
      console.error('Failed to list admin users:', error);
      res.status(500).json({error: 'Failed to load users.'});
    }
  },
);

app.post(
  '/api/admin/users',
  requireAuth,
  requireRole(['super_admin']),
  async (req: AuthRequest, res) => {
    try {
      const b = req.body;
      const email = String(b.email || '').trim().toLowerCase();
      const name = String(b.name || '').trim() || email.split('@')[0];
      const allowedRoles: AdminRole[] = [
        'super_admin',
        'administrator',
        'editor',
        'translator',
      ];
      const role = allowedRoles.includes(b.role) ? b.role : 'editor';
      if (!isValidEmail(email)) {
        res.status(400).json({error: 'Valid Google account email required.'});
        return;
      }

      const [created] = await db
        .insert(users)
        .values({
          uid: `pending-${email}-${Date.now()}`,
          email,
          name,
          role,
          active: true,
        })
        .returning();

      await writeAuditLog(req, 'CREATE', 'admin_user', created.id, `Invited ${email} as ${role}`);
      res.status(201).json(created);
    } catch (error) {
      console.error('Create admin user failed:', error);
      res.status(400).json({error: 'Failed to add administrator.'});
    }
  },
);

app.patch(
  '/api/admin/users/:id',
  requireAuth,
  requireRole(['super_admin']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      const b = req.body;
      const allowedRoles: AdminRole[] = [
        'super_admin',
        'administrator',
        'editor',
        'translator',
      ];
      const role = allowedRoles.includes(b.role) ? b.role : undefined;

      const [updated] = await db
        .update(users)
        .set({
          ...(role ? {role} : {}),
          ...(typeof b.active === 'boolean' ? {active: b.active} : {}),
        })
        .where(eq(users.id, id))
        .returning();
      if (!updated) {
        res.status(404).json({error: 'User not found.'});
        return;
      }
      await writeAuditLog(req, 'UPDATE', 'admin_user', id, `Updated ${updated.email} (${updated.role})`);
      res.json(updated);
    } catch (error) {
      console.error('Update admin user failed:', error);
      res.status(400).json({error: 'Failed to update administrator.'});
    }
  },
);

app.delete(
  '/api/admin/users/:id',
  requireAuth,
  requireRole(['super_admin']),
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params['id']);
      if (req.adminRecord?.id === id) {
        res.status(400).json({error: 'You cannot remove your own active Super Admin account.'});
        return;
      }
      const [deleted] = await db.delete(users).where(eq(users.id, id)).returning();
      if (!deleted) {
        res.status(404).json({error: 'User not found.'});
        return;
      }
      await writeAuditLog(req, 'DELETE', 'admin_user', id, `Removed admin ${deleted.email}`);
      res.json({ok: true});
    } catch (error) {
      console.error('Delete admin user failed:', error);
      res.status(500).json({error: 'Failed to remove administrator.'});
    }
  },
);

app.get('/api/admin/audit-logs', requireAuth, async (_req, res) => {
  try {
    const rows = await db
      .select()
      .from(auditLogs)
      .orderBy(desc(auditLogs.createdAt))
      .limit(100);
    res.json(rows);
  } catch (error) {
    console.error('Failed to fetch audit logs:', error);
    res.status(500).json({error: 'Failed to fetch audit logs.'});
  }
});

app.get(
  '/api/admin/backup',
  requireAuth,
  requireRole(['super_admin', 'administrator']),
  async (req: AuthRequest, res) => {
    try {
      const [
        svcRows,
        projRows,
        prodRows,
        artRows,
        teamRows,
        inqRows,
        mediaRows,
        configRows,
      ] = await Promise.all([
        db.select().from(services),
        db.select().from(projects),
        db.select().from(products),
        db.select().from(articles),
        db.select().from(teamMembers),
        db.select().from(inquiries),
        db.select().from(mediaAssets),
        db.select().from(siteConfigs),
      ]);

      await writeAuditLog(req, 'BACKUP', 'database', 'all', 'Exported full JSON CMS backup');
      res
        .header('Content-Type', 'application/json')
        .header(
          'Content-Disposition',
          `attachment; filename="synkron-cms-backup-${new Date().toISOString().slice(0, 10)}.json"`,
        )
        .send(
          JSON.stringify(
            {
              exportedAt: new Date().toISOString(),
              services: svcRows,
              projects: projRows,
              products: prodRows,
              articles: artRows,
              teamMembers: teamRows,
              inquiries: inqRows,
              mediaAssets: mediaRows,
              siteConfigs: configRows.filter((c) => c.key !== 'admin_credentials'),
            },
            null,
            2,
          ),
        );
    } catch (error) {
      console.error('Backup export failed:', error);
      res.status(500).json({error: 'Backup export failed.'});
    }
  },
);

// ============================================================================
// Static Files & Angular SSR Catch-All
// ============================================================================

app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

export const reqHandler = createNodeRequestHandler(app);

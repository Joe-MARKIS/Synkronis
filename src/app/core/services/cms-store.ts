import {isPlatformBrowser} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {computed, inject, Injectable, PLATFORM_ID, signal} from '@angular/core';
import {Meta, Title} from '@angular/platform-browser';
import {firstValueFrom} from 'rxjs';
import {
  CmsArticle,
  CmsClientReview,
  CmsProduct,
  CmsProject,
  CmsService,
  GlobalFaqItem,
  HomepageConfig,
  Lang,
  PublicBootstrapResponse,
  SearchResponse,
  SiteSettings,
} from '../models/cms.models';

@Injectable({providedIn: 'root'})
export class CmsStore {
  private readonly http = inject(HttpClient);
  private readonly titleSvc = inject(Title);
  private readonly metaSvc = inject(Meta);
  private readonly platformId = inject(PLATFORM_ID);

  readonly loading = signal<boolean>(true);
  readonly error = signal<string | null>(null);

  readonly services = signal<CmsService[]>([]);
  readonly projects = signal<CmsProject[]>([]);
  readonly products = signal<CmsProduct[]>([]);
  readonly articles = signal<CmsArticle[]>([]);
  readonly reviews = signal<CmsClientReview[]>([]);
  readonly settings = signal<SiteSettings | null>(null);
  readonly homepage = signal<HomepageConfig | null>(null);
  readonly faqs = signal<GlobalFaqItem[]>([]);

  readonly featuredProjects = computed(() =>
    this.projects().filter((p) => p.featured),
  );
  readonly featuredProducts = computed(() =>
    this.products().filter((p) => p.featured),
  );

  private loaded = false;

  async loadBootstrap(force = false): Promise<void> {
    if (this.loaded && !force) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      const data = await firstValueFrom(
        this.http.get<PublicBootstrapResponse>('/api/public/bootstrap'),
      );
      this.services.set(data.services || []);
      this.projects.set(data.projects || []);
      this.products.set(data.products || []);
      this.articles.set(data.articles || []);
      this.reviews.set(data.reviews || []);
      this.settings.set(data.settings || null);
      this.homepage.set(data.homepage || null);
      this.faqs.set(data.faqs || []);
      this.loaded = true;
    } catch (err) {
      if (isPlatformBrowser(this.platformId) && !force) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        try {
          const retryData = await firstValueFrom(
            this.http.get<PublicBootstrapResponse>('/api/public/bootstrap'),
          );
          this.services.set(retryData.services || []);
          this.projects.set(retryData.projects || []);
          this.products.set(retryData.products || []);
          this.articles.set(retryData.articles || []);
          this.reviews.set(retryData.reviews || []);
          this.settings.set(retryData.settings || null);
          this.homepage.set(retryData.homepage || null);
          this.faqs.set(retryData.faqs || []);
          this.loaded = true;
          return;
        } catch {
          // fall through to error state
        }
      }
      console.error('Failed to load CMS bootstrap:', err);
      this.error.set('Unable to load content right now.');
    } finally {
      this.loading.set(false);
    }
  }

  async search(query: string, lang: Lang): Promise<SearchResponse> {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      return {services: [], projects: [], products: [], articles: []};
    }

    try {
      return await firstValueFrom(
        this.http.get<SearchResponse>('/api/public/search', {
          params: {q: trimmed, lang},
        }),
      );
    } catch {
      if (isPlatformBrowser(this.platformId)) {
        await new Promise((resolve) => setTimeout(resolve, 600));
        try {
          return await firstValueFrom(
            this.http.get<SearchResponse>('/api/public/search', {
              params: {q: trimmed, lang},
            }),
          );
        } catch {
          // Fall back to already-loaded store items below
        }
      }
      return this.searchLocal(trimmed.toLowerCase(), lang);
    }
  }

  private searchLocal(q: string, lang: Lang): SearchResponse {
    const alt: Lang = lang === 'fr' ? 'en' : 'fr';

    const matchedServices = this.services()
      .filter((s) => (lang === 'fr' ? s.publishedFr : s.publishedEn))
      .filter((s) => {
        const t = s.translations?.[lang] || s.translations?.[alt];
        const techs = Array.isArray(s.technologies) ? s.technologies : [];
        return (
          String(t?.title || '').toLowerCase().includes(q) ||
          String(t?.summary || '').toLowerCase().includes(q) ||
          String(t?.tagline || '').toLowerCase().includes(q) ||
          String(s.category || '').toLowerCase().includes(q) ||
          techs.some((tech) => String(tech || '').toLowerCase().includes(q))
        );
      })
      .slice(0, 5)
      .map((s) => {
        const t = s.translations?.[lang] || s.translations?.[alt];
        return {
          slug: s.slug,
          title: t?.title || s.slug,
          subtitle: t?.tagline || t?.summary || '',
          category: s.category || '',
        };
      });

    const matchedProjects = this.projects()
      .filter((p) => (lang === 'fr' ? p.publishedFr : p.publishedEn))
      .filter((p) => {
        const t = p.translations?.[lang] || p.translations?.[alt];
        return (
          String(t?.title || '').toLowerCase().includes(q) ||
          String(t?.shortDesc || '').toLowerCase().includes(q) ||
          String(p.category || '').toLowerCase().includes(q)
        );
      })
      .slice(0, 5)
      .map((p) => {
        const t = p.translations?.[lang] || p.translations?.[alt];
        return {
          slug: p.slug,
          title: t?.title || p.slug,
          subtitle: t?.shortDesc || '',
          category: p.category || '',
        };
      });

    const matchedProducts = this.products()
      .filter((pr) => (lang === 'fr' ? pr.publishedFr : pr.publishedEn))
      .filter((pr) => {
        const t = pr.translations?.[lang] || pr.translations?.[alt];
        return (
          String(t?.title || '').toLowerCase().includes(q) ||
          String(t?.shortDesc || '').toLowerCase().includes(q) ||
          String(t?.tagline || '').toLowerCase().includes(q) ||
          String(pr.category || '').toLowerCase().includes(q)
        );
      })
      .slice(0, 5)
      .map((pr) => {
        const t = pr.translations?.[lang] || pr.translations?.[alt];
        return {
          slug: pr.slug,
          title: t?.title || pr.slug,
          subtitle: t?.tagline || t?.shortDesc || '',
          category: pr.category || '',
        };
      });

    return {
      services: matchedServices,
      projects: matchedProjects,
      products: matchedProducts,
      articles: [],
    };
  }

  async submitInquiry(payload: {
    kind: 'contact' | 'project';
    name: string;
    email: string;
    subject?: string;
    phone?: string;
    company?: string;
    serviceType?: string;
    budget?: string;
    timeline?: string;
    message: string;
    language: Lang;
  }): Promise<{ok: boolean; id: number}> {
    return firstValueFrom(
      this.http.post<{ok: boolean; id: number}>('/api/public/inquiries', payload),
    );
  }

  async submitReview(payload: {
    clientName: string;
    company?: string;
    role?: string;
    projectOrService?: string;
    rating: number;
    quote: string;
    language: Lang;
  }): Promise<{ok: boolean; id: number; review: CmsClientReview}> {
    return firstValueFrom(
      this.http.post<{ok: boolean; id: number; review: CmsClientReview}>('/api/public/reviews', payload),
    );
  }

  async subscribeNewsletter(email: string, language: Lang): Promise<{ok: boolean}> {
    return firstValueFrom(
      this.http.post<{ok: boolean}>('/api/public/newsletter', {email, language}),
    );
  }

  trackPageView(
    path: string,
    language: Lang,
    entityType = 'page',
    entitySlug = '',
  ): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const referrer =
      typeof document !== 'undefined' && document.referrer
        ? document.referrer.slice(0, 120)
        : 'direct';
    this.http
      .post('/api/public/analytics/view', {
        path,
        language,
        entityType,
        entitySlug,
        referrer,
      })
      .subscribe({error: () => undefined});
  }

  setSeo(title: string, description: string): void {
    this.titleSvc.setTitle(title);
    this.metaSvc.updateTag({name: 'description', content: description});
    this.metaSvc.updateTag({property: 'og:title', content: title});
    this.metaSvc.updateTag({property: 'og:description', content: description});
  }
}

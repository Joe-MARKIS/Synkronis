import crypto from 'node:crypto';
import {NextFunction, Request, Response} from 'express';
import {DecodedIdToken} from 'firebase-admin/auth';
import {eq} from 'drizzle-orm';
import {adminAuth} from '../lib/firebase-admin';
import {db} from '../db/index';
import {users} from '../db/schema';

export type AdminRole = 'super_admin' | 'administrator' | 'editor' | 'translator';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  adminRecord?: {
    id: number;
    uid: string;
    email: string;
    name: string;
    role: AdminRole;
    active: boolean;
  };
}

const OWNER_EMAIL = 'magik4080@gmail.com';
const SESSION_PREFIX = 'synkron-v1.';
const SESSION_SECRET =
  process.env['ADMIN_SESSION_SECRET']?.trim() ||
  crypto.randomBytes(32).toString('hex');

interface SessionPayload {
  uid: string;
  username: string;
  role: AdminRole;
  exp: number;
}

export function createAdminSessionToken(username: string): string {
  const payload: SessionPayload = {
    uid: `local-admin:${username}`,
    username,
    role: 'super_admin',
    exp: Date.now() + 8 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${SESSION_PREFIX}${encoded}.${signature}`;
}

export function verifyAdminSessionToken(token: string): SessionPayload | null {
  if (!token.startsWith(SESSION_PREFIX)) return null;
  const rest = token.slice(SESSION_PREFIX.length);
  const dotIdx = rest.indexOf('.');
  if (dotIdx <= 0) return null;

  const encoded = rest.slice(0, dotIdx);
  const providedSig = rest.slice(dotIdx + 1);
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const bufA = Buffer.from(providedSig, 'utf8');
  const bufB = Buffer.from(expectedSig, 'utf8');
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8'),
    ) as SessionPayload;
    if (!parsed.exp || parsed.exp <= Date.now() || !parsed.username) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

const rateBuckets = new Map<string, {count: number; resetAt: number}>();

export function rateLimit(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${req.ip || 'unknown'}:${req.path}`;
    const now = Date.now();
    const entry = rateBuckets.get(key);
    if (!entry || entry.resetAt <= now) {
      rateBuckets.set(key, {count: 1, resetAt: now + windowMs});
      next();
      return;
    }
    if (entry.count >= maxRequests) {
      res.status(429).json({
        error: 'Too many requests. Please wait a moment before trying again.',
      });
      return;
    }
    entry.count += 1;
    next();
  };
}

async function resolveAdminUser(decoded: DecodedIdToken) {
  const email = (decoded.email || '').toLowerCase();
  const displayName =
    typeof decoded['name'] === 'string' && decoded['name'].trim()
      ? decoded['name'].trim()
      : email.split('@')[0] || 'Administrator';

  try {
    const existingByUid = await db
      .select()
      .from(users)
      .where(eq(users.uid, decoded.uid))
      .limit(1);

    if (existingByUid.length > 0) {
      const record = existingByUid[0];
      await db
        .update(users)
        .set({lastLoginAt: new Date()})
        .where(eq(users.id, record.id));
      return {
        id: record.id,
        uid: record.uid,
        email: record.email,
        name: record.name,
        role: record.role as AdminRole,
        active: record.active,
      };
    }

    const existingByEmail = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingByEmail.length > 0) {
      const record = existingByEmail[0];
      const updated = await db
        .update(users)
        .set({
          uid: decoded.uid,
          name: displayName,
          lastLoginAt: new Date(),
        })
        .where(eq(users.id, record.id))
        .returning();
      const row = updated[0];
      return {
        id: row.id,
        uid: row.uid,
        email: row.email,
        name: row.name,
        role: row.role as AdminRole,
        active: row.active,
      };
    }

    if (email === OWNER_EMAIL) {
      const inserted = await db
        .insert(users)
        .values({
          uid: decoded.uid,
          email,
          name: displayName,
          role: 'super_admin',
          active: true,
          lastLoginAt: new Date(),
        })
        .onConflictDoUpdate({
          target: users.uid,
          set: {email, lastLoginAt: new Date()},
        })
        .returning();
      const row = inserted[0];
      return {
        id: row.id,
        uid: row.uid,
        email: row.email,
        name: row.name,
        role: row.role as AdminRole,
        active: row.active,
      };
    }

    return null;
  } catch (error) {
    console.error('Failed to resolve admin user:', error);
    throw new Error('Authentication lookup failed.', {cause: error});
  }
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({error: 'Unauthorized: Missing Bearer token'});
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({error: 'Unauthorized: Empty Bearer token'});
    return;
  }

  const customSession = verifyAdminSessionToken(token);
  if (customSession) {
    req.adminRecord = {
      id: 0,
      uid: customSession.uid,
      email: 'admin@synkronis.com',
      name: customSession.username,
      role: customSession.role,
      active: true,
    };
    next();
    return;
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    const adminRecord = await resolveAdminUser(decodedToken);
    if (!adminRecord || !adminRecord.active) {
      res.status(403).json({
        error:
          'Forbidden: This account is not authorized to access the Synkron IS Administration Portal.',
      });
      return;
    }
    req.user = decodedToken;
    req.adminRecord = adminRecord;
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    res.status(401).json({error: 'Unauthorized: Invalid or expired token'});
  }
};

export function requireRole(allowedRoles: AdminRole[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const role = req.adminRecord?.role;
    if (!role || !allowedRoles.includes(role)) {
      res.status(403).json({
        error: 'Forbidden: Insufficient permissions for this operation.',
      });
      return;
    }
    next();
  };
}

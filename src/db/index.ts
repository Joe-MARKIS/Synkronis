import {drizzle} from 'drizzle-orm/node-postgres';
import {Pool} from 'pg';
import * as schema from './schema';

declare global {
  var _postgresPool: Pool | undefined;
}

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env['SQL_HOST'],
      user: process.env['SQL_USER'],
      password: process.env['SQL_PASSWORD'],
      database: process.env['SQL_DB_NAME'],
      max: 10,
      keepAlive: true,
      idleTimeoutMillis: 15000,
      connectionTimeoutMillis: 20000,
    });

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle SQL pool client:', err);
    });
  }
  return global._postgresPool;
};

const pool = createPool();

export const db = drizzle(pool, {schema});

function isTransientDbError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as {code?: unknown; message?: unknown; cause?: unknown};
  const code = String(record.code || '');
  const message = String(record.message || '').toLowerCase();
  if (
    code === 'ECONNRESET' ||
    code === 'ECONNREFUSED' ||
    code === 'ETIMEDOUT' ||
    code === 'EPIPE' ||
    code === '57P01' ||
    code === '57P02' ||
    code === '57P03' ||
    code === '08001' ||
    code === '08003' ||
    code === '08006'
  ) {
    return true;
  }
  if (
    message.includes('connection terminated') ||
    message.includes('client has encountered a connection error') ||
    message.includes('connection timeout') ||
    message.includes('timeout expired') ||
    message.includes('econnreset') ||
    message.includes('econnrefused')
  ) {
    return true;
  }
  if (record.cause && record.cause !== err) {
    return isTransientDbError(record.cause);
  }
  return false;
}

export async function withDbRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries || !isTransientDbError(err)) {
        throw err;
      }
      attempt++;
      await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
    }
  }
}

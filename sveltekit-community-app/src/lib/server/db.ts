import { env } from '$env/dynamic/private';
import { createDb } from '@community/shared-core/db';

if (!env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

const { db, client } = createDb(env.DATABASE_URL);

export { db, client };

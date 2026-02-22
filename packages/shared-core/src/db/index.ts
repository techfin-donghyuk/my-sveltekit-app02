import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { sharedSchema } from './schema';

export function createPgClient(databaseUrl: string) {
  return postgres(databaseUrl, { max: 10 });
}

export function createDb(databaseUrl: string) {
  const client = createPgClient(databaseUrl);
  const db = drizzle(client, { schema: sharedSchema });
  return { client, db };
}

export type SharedSchema = typeof sharedSchema;
export * from './schema';

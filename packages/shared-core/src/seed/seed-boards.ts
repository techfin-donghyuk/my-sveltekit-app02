import { createDb } from '../db';
import { boards } from '../db/schema';

const DEFAULT_KEYS = ['board.general', 'board.question', 'board.notice'];

async function run() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('DATABASE_URL 환경변수가 필요합니다.');
  }

  const { db, client } = createDb(databaseUrl);
  try {
    const existing = await db.query.boards.findMany();
    const existingKeys = new Set(existing.map((b) => b.i18nKey));
    const values = DEFAULT_KEYS.filter((key) => !existingKeys.has(key)).map((i18nKey) => ({ i18nKey, isActive: true }));

    if (!values.length) {
      console.log('no boards to seed');
      return;
    }

    await db.insert(boards).values(values);
    console.log(`seeded ${values.length} boards`);
  } finally {
    await client.end();
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});

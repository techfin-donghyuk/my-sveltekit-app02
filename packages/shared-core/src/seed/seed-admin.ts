import { eq } from 'drizzle-orm';
import { createDb } from '../db';
import { admins } from '../db/schema';
import { hashPassword } from '../security';

async function run() {
  const databaseUrl = process.env.DATABASE_URL;
  const loginId = process.env.SEED_ADMIN_LOGIN_ID;
  const password = process.env.SEED_ADMIN_PASSWORD;
  const nickname = process.env.SEED_ADMIN_NICKNAME ?? 'superadmin';
  const countryCode = process.env.SEED_ADMIN_COUNTRY ?? 'KR';
  const languageCode = process.env.SEED_ADMIN_LANG ?? 'ko';

  if (!databaseUrl || !loginId || !password) {
    throw new Error('DATABASE_URL, SEED_ADMIN_LOGIN_ID, SEED_ADMIN_PASSWORD 환경변수가 필요합니다.');
  }

  const { client, db } = createDb(databaseUrl);

  try {
    const exists = await db.query.admins.findFirst({ where: eq(admins.loginId, loginId) });
    if (exists) {
      console.log(`admin ${loginId} already exists`);
      return;
    }

    await db.insert(admins).values({
      loginId,
      passwordHash: await hashPassword(password),
      nickname,
      countryCode,
      languageCode,
      isActive: true
    });

    console.log(`admin ${loginId} created`);
  } finally {
    await client.end();
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});

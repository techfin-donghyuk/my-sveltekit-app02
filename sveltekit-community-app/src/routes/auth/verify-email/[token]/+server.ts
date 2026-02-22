import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { eq } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { consumeEmailVerifyToken } from '$lib/server/tokens';

export const GET: RequestHandler = async ({ params }) => {
  const memberId = await consumeEmailVerifyToken(params.token);
  if (memberId) {
    await db.update(members).set({ isEmailVerified: true }).where(eq(members.id, memberId));
  }

  throw redirect(302, '/auth/login?verified=1');
};

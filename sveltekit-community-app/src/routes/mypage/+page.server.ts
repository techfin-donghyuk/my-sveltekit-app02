import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { hashPassword } from '@community/shared-core/security';
import { db } from '$lib/server/db';
import { requireMember } from '$lib/server/guards';

export const load: PageServerLoad = async ({ locals }) => {
  if (!locals.member) throw redirect(302, '/auth/login');
  const member = await db.query.members.findFirst({ where: eq(members.id, locals.member.id) });
  return { member };
};

export const actions: Actions = {
  profile: async (event) => {
    const member = requireMember(event);
    const form = await event.request.formData();

    const nickname = String(form.get('nickname') ?? '').trim();
    const countryCode = String(form.get('countryCode') ?? '').trim().toUpperCase();
    const languageCode = String(form.get('languageCode') ?? '').trim().toLowerCase();

    await db
      .update(members)
      .set({ nickname: nickname || undefined, countryCode: countryCode || undefined, languageCode: languageCode || undefined })
      .where(eq(members.id, member.id));

    return { updated: true };
  },
  password: async (event) => {
    const member = requireMember(event);
    const form = await event.request.formData();
    const password = String(form.get('password') ?? '');
    if (password.length < 8) return fail(400, { message: '비밀번호는 8자 이상이어야 합니다.' });

    await db.update(members).set({ passwordHash: await hashPassword(password) }).where(eq(members.id, member.id));
    return { updatedPassword: true };
  },
  withdraw: async (event) => {
    const member = requireMember(event);
    await db.update(members).set({ isWithdrawn: true }).where(eq(members.id, member.id));
    event.cookies.delete('community_session', { path: '/' });
    throw redirect(302, '/');
  }
};

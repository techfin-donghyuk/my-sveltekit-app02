import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { admins } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireAdmin } from '$lib/server/guards';
import { hashPassword } from '@community/shared-core/security';

export const load: PageServerLoad = async (event) => {
  requireAdmin(event);
  const rows = await db.query.admins.findMany({ orderBy: (t, { desc }) => [desc(t.createdAt)] });
  return { admins: rows };
};

export const actions: Actions = {
  create: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const loginId = String(form.get('loginId') ?? '').trim();
    const password = String(form.get('password') ?? '');
    const nickname = String(form.get('nickname') ?? '').trim();
    const countryCode = String(form.get('countryCode') ?? 'KR').trim().toUpperCase();
    const languageCode = String(form.get('languageCode') ?? 'ko').trim().toLowerCase();

    if (!loginId || !password || !nickname) return fail(400, { message: '필수값 누락' });

    await db.insert(admins).values({
      loginId,
      passwordHash: await hashPassword(password),
      nickname,
      countryCode,
      languageCode,
      isActive: true
    });

    return { created: true };
  },
  deactivate: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const adminId = String(form.get('adminId') ?? '');
    await db.update(admins).set({ isActive: false }).where(eq(admins.id, adminId));
    return { deactivated: true };
  }
};

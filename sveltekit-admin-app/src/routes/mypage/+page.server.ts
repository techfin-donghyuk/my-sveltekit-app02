import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { admins } from '@community/shared-core/schema';
import { hashPassword } from '@community/shared-core/security';
import { db } from '$lib/server/db';
import { requireAdmin } from '$lib/server/guards';

export const load: PageServerLoad = async (event) => {
  const admin = requireAdmin(event);
  const row = await db.query.admins.findFirst({ where: eq(admins.id, admin.id) });
  return { admin: row };
};

export const actions: Actions = {
  profile: async (event) => {
    const admin = requireAdmin(event);
    const form = await event.request.formData();
    const nickname = String(form.get('nickname') ?? '').trim();
    const countryCode = String(form.get('countryCode') ?? '').trim().toUpperCase();
    const languageCode = String(form.get('languageCode') ?? '').trim().toLowerCase();

    await db.update(admins).set({ nickname, countryCode, languageCode }).where(eq(admins.id, admin.id));
    return { updated: true };
  },
  password: async (event) => {
    const admin = requireAdmin(event);
    const form = await event.request.formData();
    const password = String(form.get('password') ?? '');
    if (password.length < 8) return fail(400, { message: '8자 이상 비밀번호' });
    await db.update(admins).set({ passwordHash: await hashPassword(password) }).where(eq(admins.id, admin.id));
    return { updatedPassword: true };
  },
  withdraw: async (event) => {
    const admin = requireAdmin(event);
    await db.update(admins).set({ isActive: false }).where(eq(admins.id, admin.id));
    event.cookies.delete('admin_session', { path: '/' });
    throw redirect(302, '/auth/login');
  }
};

import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { eq } from 'drizzle-orm';
import { admins } from '@community/shared-core/schema';
import { verifyPassword } from '@community/shared-core/security';
import { db } from '$lib/server/db';
import { setAdminSession } from '$lib/server/session';

export const actions: Actions = {
  default: async ({ request, cookies }) => {
    const form = await request.formData();
    const loginId = String(form.get('loginId') ?? '').trim();
    const password = String(form.get('password') ?? '');

    const admin = await db.query.admins.findFirst({ where: eq(admins.loginId, loginId) });
    if (!admin) return fail(401, { message: '아이디 또는 비밀번호가 올바르지 않습니다.' });

    const ok = await verifyPassword(admin.passwordHash, password);
    if (!ok) return fail(401, { message: '아이디 또는 비밀번호가 올바르지 않습니다.' });
    if (!admin.isActive) return fail(403, { message: '비활성화된 관리자입니다.' });

    setAdminSession(cookies, admin.id);
    throw redirect(302, '/');
  }
};

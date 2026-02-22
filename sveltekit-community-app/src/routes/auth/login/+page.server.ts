import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { eq } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { verifyPassword } from '@community/shared-core/security';
import { db } from '$lib/server/db';
import { setMemberSession } from '$lib/server/session';

export const actions: Actions = {
  default: async ({ request, cookies }) => {
    const form = await request.formData();
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const password = String(form.get('password') ?? '');

    const member = await db.query.members.findFirst({ where: eq(members.email, email) });
    if (!member) return fail(401, { message: '이메일 또는 비밀번호가 틀렸습니다.' });

    const ok = await verifyPassword(member.passwordHash, password);
    if (!ok) return fail(401, { message: '이메일 또는 비밀번호가 틀렸습니다.' });

    if (!member.isEmailVerified) return fail(403, { message: '이메일 인증이 필요합니다.' });
    if (member.approvalStatus !== 'approved') return fail(403, { message: '관리자 승인 후 로그인 가능합니다.' });
    if (member.isWithdrawn) return fail(403, { message: '탈퇴 처리된 계정입니다.' });

    setMemberSession(cookies, member.id);
    throw redirect(302, '/');
  }
};

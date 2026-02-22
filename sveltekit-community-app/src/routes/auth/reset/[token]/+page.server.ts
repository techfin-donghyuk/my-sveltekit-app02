import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { hashPassword } from '@community/shared-core/security';
import { db } from '$lib/server/db';
import { consumePasswordResetToken } from '$lib/server/tokens';

export const load: PageServerLoad = async () => ({ valid: true });

export const actions: Actions = {
  default: async ({ params, request }) => {
    const form = await request.formData();
    const password = String(form.get('password') ?? '');

    if (password.length < 8) {
      return fail(400, { message: '비밀번호는 8자 이상이어야 합니다.' });
    }

    const memberId = await consumePasswordResetToken(params.token);
    if (!memberId) {
      return fail(400, { message: '유효하지 않거나 만료된 토큰입니다.' });
    }

    await db.update(members).set({ passwordHash: await hashPassword(password) }).where(eq(members.id, memberId));
    throw redirect(302, '/auth/login?reset=1');
  }
};

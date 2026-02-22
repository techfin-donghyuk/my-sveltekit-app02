import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { hashPassword } from '@community/shared-core/security';
import { db } from '$lib/server/db';
import { createEmailVerifyToken } from '$lib/server/tokens';
import { sendEmailVerification } from '$lib/server/email';
import { verifyCaptcha } from '$lib/server/captcha';

export const load: PageServerLoad = async () => ({
  captchaId: crypto.randomUUID()
});

export const actions: Actions = {
  default: async ({ request, url }) => {
    const form = await request.formData();

    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const password = String(form.get('password') ?? '');
    const nickname = String(form.get('nickname') ?? '').trim();
    const countryCode = String(form.get('countryCode') ?? 'KR').trim().toUpperCase();
    const languageCode = String(form.get('languageCode') ?? 'ko').trim().toLowerCase();
    const captchaId = String(form.get('captchaId') ?? '');
    const captchaAnswer = String(form.get('captchaAnswer') ?? '');

    if (!email || !password || !nickname || !captchaId || !captchaAnswer) {
      return fail(400, { message: '필수 항목이 비어 있습니다.' });
    }

    const captchaOk = await verifyCaptcha('signup', captchaId, captchaAnswer);
    if (!captchaOk) {
      return fail(400, { message: 'captcha 인증 실패' });
    }

    const exists = await db.query.members.findFirst({ where: eq(members.email, email) });
    if (exists) {
      return fail(409, { message: '이미 등록된 이메일입니다.' });
    }

    const inserted = await db
      .insert(members)
      .values({
        email,
        passwordHash: await hashPassword(password),
        nickname,
        countryCode,
        languageCode,
        approvalStatus: 'pending',
        isEmailVerified: false,
        isWithdrawn: false
      })
      .returning({ id: members.id, email: members.email });

    const member = inserted[0];
    const token = await createEmailVerifyToken(member.id);
    const verifyUrl = `${url.origin}/auth/verify-email/${token}`;
    await sendEmailVerification(member.email, verifyUrl);

    throw redirect(302, '/auth/login?registered=1');
  }
};

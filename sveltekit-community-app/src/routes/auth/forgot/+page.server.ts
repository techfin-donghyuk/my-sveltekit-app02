import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { verifyCaptcha } from '$lib/server/captcha';
import { createPasswordResetToken } from '$lib/server/tokens';
import { sendPasswordResetEmail } from '$lib/server/email';

export const load: PageServerLoad = async () => ({ captchaId: crypto.randomUUID() });

export const actions: Actions = {
  default: async ({ request, url }) => {
    const form = await request.formData();
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const captchaId = String(form.get('captchaId') ?? '');
    const captchaAnswer = String(form.get('captchaAnswer') ?? '');

    const captchaOk = await verifyCaptcha('password-reset', captchaId, captchaAnswer);
    if (!captchaOk) return fail(400, { message: 'captcha 인증 실패' });

    const member = await db.query.members.findFirst({ where: eq(members.email, email) });
    if (member) {
      const token = await createPasswordResetToken(member.id);
      await sendPasswordResetEmail(email, `${url.origin}/auth/reset/${token}`);
    }

    return { done: true };
  }
};

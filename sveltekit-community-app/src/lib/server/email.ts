import { env } from '$env/dynamic/private';
import { Resend } from 'resend';

const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export async function sendEmailVerification(email: string, verifyUrl: string) {
  if (!resend || !env.MAIL_FROM) {
    console.log(`[DEV] verify email: ${email} => ${verifyUrl}`);
    return;
  }

  await resend.emails.send({
    from: env.MAIL_FROM,
    to: email,
    subject: 'Verify your email',
    html: `<p>Click this link to verify your email:</p><p><a href=\"${verifyUrl}\">${verifyUrl}</a></p>`
  });
}

export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  if (!resend || !env.MAIL_FROM) {
    console.log(`[DEV] reset email: ${email} => ${resetUrl}`);
    return;
  }

  await resend.emails.send({
    from: env.MAIL_FROM,
    to: email,
    subject: 'Reset your password',
    html: `<p>Click this link to reset your password:</p><p><a href=\"${resetUrl}\">${resetUrl}</a></p>`
  });
}

import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

type SessionPayload = {
  scope: 'admin';
  adminId: string;
  exp: number;
};

const COOKIE_NAME = 'admin_session';

function sign(value: string) {
  return createHmac('sha256', env.BETTER_AUTH_SECRET || 'dev-secret').update(value).digest('hex');
}

function encode(payload: SessionPayload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${body}.${sign(body)}`;
}

function decode(raw: string): SessionPayload | null {
  const [body, sig] = raw.split('.');
  if (!body || !sig) return null;

  const expected = sign(body);
  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;

  const payload = JSON.parse(Buffer.from(body, 'base64url').toString()) as SessionPayload;
  if (payload.exp < Date.now()) return null;
  return payload;
}

export function setAdminSession(cookies: Cookies, adminId: string) {
  cookies.set(
    COOKIE_NAME,
    encode({
      scope: 'admin',
      adminId,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 14
    }),
    {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      maxAge: 60 * 60 * 24 * 14
    }
  );
}

export function getAdminSession(cookies: Cookies) {
  const raw = cookies.get(COOKIE_NAME);
  if (!raw) return null;
  return decode(raw);
}

export function clearAdminSession(cookies: Cookies) {
  cookies.delete(COOKIE_NAME, { path: '/' });
}

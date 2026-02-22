import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

type SessionPayload = {
  scope: 'member';
  memberId: string;
  exp: number;
};

const COOKIE_NAME = 'community_session';

function sign(value: string) {
  return createHmac('sha256', env.BETTER_AUTH_SECRET || 'dev-secret').update(value).digest('hex');
}

function encode(payload: SessionPayload) {
  const json = JSON.stringify(payload);
  const body = Buffer.from(json).toString('base64url');
  const sig = sign(body);
  return `${body}.${sig}`;
}

function decode(raw: string): SessionPayload | null {
  const [body, sig] = raw.split('.');
  if (!body || !sig) return null;

  const actualSig = sign(body);
  const safe = timingSafeEqual(Buffer.from(sig), Buffer.from(actualSig));
  if (!safe) return null;

  const payload = JSON.parse(Buffer.from(body, 'base64url').toString()) as SessionPayload;
  if (payload.exp < Date.now()) return null;
  return payload;
}

export function setMemberSession(cookies: Cookies, memberId: string) {
  const token = encode({ scope: 'member', memberId, exp: Date.now() + 1000 * 60 * 60 * 24 * 14 });
  cookies.set(COOKIE_NAME, token, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    maxAge: 60 * 60 * 24 * 14
  });
}

export function clearMemberSession(cookies: Cookies) {
  cookies.delete(COOKIE_NAME, { path: '/' });
}

export function getMemberSession(cookies: Cookies) {
  const raw = cookies.get(COOKIE_NAME);
  if (!raw) return null;
  return decode(raw);
}

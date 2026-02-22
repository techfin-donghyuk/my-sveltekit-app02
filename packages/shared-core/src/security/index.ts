import argon2 from 'argon2';
import { randomBytes } from 'node:crypto';

export async function hashPassword(password: string) {
  return argon2.hash(password, { type: argon2.argon2id });
}

export async function verifyPassword(hash: string, plain: string) {
  return argon2.verify(hash, plain);
}

export function generateToken(bytes = 32) {
  return randomBytes(bytes).toString('hex');
}

function normalizeIp(ip: string) {
  return ip.replace(/^::ffff:/, '').trim();
}

export function extractClientIp(headers: Headers, remoteAddress?: string | null) {
  const xff = headers.get('x-forwarded-for');
  if (xff) {
    const firstIp = xff.split(',')[0]?.trim();
    if (firstIp) return normalizeIp(firstIp);
  }

  const realIp = headers.get('x-real-ip');
  if (realIp) return normalizeIp(realIp);

  return normalizeIp(remoteAddress ?? '127.0.0.1');
}

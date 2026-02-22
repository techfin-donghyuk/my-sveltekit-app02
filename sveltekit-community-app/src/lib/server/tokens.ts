import { generateToken } from '@community/shared-core/security';
import { passwordResetKey } from '@community/shared-core/redis';
import { redis } from './redis';

const EMAIL_VERIFY_PREFIX = 'email-verify:member:';

export async function createEmailVerifyToken(memberId: string) {
  const token = generateToken(24);
  await redis.set(`${EMAIL_VERIFY_PREFIX}${token}`, memberId, 'EX', 60 * 30);
  return token;
}

export async function consumeEmailVerifyToken(token: string) {
  const key = `${EMAIL_VERIFY_PREFIX}${token}`;
  const memberId = await redis.get(key);
  if (!memberId) return null;
  await redis.del(key);
  return memberId;
}

export async function createPasswordResetToken(memberId: string) {
  const token = generateToken(24);
  const key = passwordResetKey('member', token);
  await redis.set(key, memberId, 'EX', 60 * 20);
  return token;
}

export async function consumePasswordResetToken(token: string) {
  const key = passwordResetKey('member', token);
  const memberId = await redis.get(key);
  if (!memberId) return null;
  await redis.del(key);
  return memberId;
}

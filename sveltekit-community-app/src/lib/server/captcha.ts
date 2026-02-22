import svgCaptcha from 'svg-captcha';
import { captchaKey } from '@community/shared-core/redis';
import { redis } from './redis';

const TTL_SECONDS = 60 * 5;

export async function createCaptcha(flow: 'signup' | 'password-reset', id: string) {
  const captcha = svgCaptcha.create({
    size: 5,
    noise: 3,
    width: 130,
    height: 40,
    color: true,
    background: '#f3f4f6'
  });

  await redis.set(captchaKey(flow, id), captcha.text.toLowerCase(), 'EX', TTL_SECONDS);
  return captcha;
}

export async function verifyCaptcha(flow: 'signup' | 'password-reset', id: string, answer: string) {
  const key = captchaKey(flow, id);
  const expected = await redis.get(key);
  if (!expected) return false;
  await redis.del(key);
  return expected === answer.trim().toLowerCase();
}

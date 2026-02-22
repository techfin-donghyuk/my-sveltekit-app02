import Redis from 'ioredis';

export type RedisKeyFlow = 'signup' | 'password-reset';

export function createRedisClient(redisUrl: string) {
  return new Redis(redisUrl);
}

export function captchaKey(flow: RedisKeyFlow, id: string) {
  return `captcha:${flow}:${id}`;
}

export function passwordResetKey(scope: 'member' | 'admin', token: string) {
  return `pwreset:${scope}:${token}`;
}

export function onlineMemberKey(memberId: string) {
  return `online:member:${memberId}`;
}

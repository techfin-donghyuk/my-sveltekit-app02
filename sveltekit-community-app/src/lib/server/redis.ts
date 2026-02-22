import { env } from '$env/dynamic/private';
import { createRedisClient } from '@community/shared-core/redis';

if (!env.REDIS_URL) {
  throw new Error('REDIS_URL is not set');
}

export const redis = createRedisClient(env.REDIS_URL);

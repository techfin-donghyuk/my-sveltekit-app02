import type { PageServerLoad } from './$types';
import { count, eq } from 'drizzle-orm';
import { boards, images, members, posts } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { redis } from '$lib/server/redis';

export const load: PageServerLoad = async () => {
  const [pendingMembers] = await db.select({ value: count() }).from(members).where(eq(members.approvalStatus, 'pending'));
  const [boardsCount] = await db.select({ value: count() }).from(boards);
  const [postsCount] = await db.select({ value: count() }).from(posts);
  const [imagesCount] = await db.select({ value: count() }).from(images);

  const onlineKeys = await redis.keys('online:member:*');

  return {
    stats: {
      pendingMembers: pendingMembers?.value ?? 0,
      onlineMembers: onlineKeys.length,
      boards: boardsCount?.value ?? 0,
      posts: postsCount?.value ?? 0,
      images: imagesCount?.value ?? 0
    }
  };
};

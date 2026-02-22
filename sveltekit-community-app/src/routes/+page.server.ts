import type { PageServerLoad } from './$types';
import { and, desc, eq } from 'drizzle-orm';
import { boards, posts } from '@community/shared-core/schema';
import { db } from '$lib/server/db';

export const load: PageServerLoad = async () => {
  const boardRows = await db.query.boards.findMany({ where: eq(boards.isActive, true), orderBy: (t, { asc }) => [asc(t.id)] });
  const latestPosts = await db
    .select({
      id: posts.id,
      boardId: posts.boardId,
      title: posts.title,
      likes: posts.likes,
      createdAt: posts.createdAt
    })
    .from(posts)
    .where(and(eq(posts.status, 'published')))
    .orderBy(desc(posts.createdAt))
    .limit(20);

  return {
    boards: boardRows,
    latestPosts
  };
};

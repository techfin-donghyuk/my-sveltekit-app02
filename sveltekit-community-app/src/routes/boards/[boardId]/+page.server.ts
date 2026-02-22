import type { PageServerLoad } from './$types';
import { and, desc, eq } from 'drizzle-orm';
import { boards, posts } from '@community/shared-core/schema';
import { db } from '$lib/server/db';

export const load: PageServerLoad = async ({ params }) => {
  const boardId = Number(params.boardId);
  const board = await db.query.boards.findFirst({ where: eq(boards.id, boardId) });
  if (!board) return { board: null, posts: [] };

  const postRows = await db
    .select({
      id: posts.id,
      title: posts.title,
      likes: posts.likes,
      createdAt: posts.createdAt
    })
    .from(posts)
    .where(and(eq(posts.boardId, boardId), eq(posts.status, 'published')))
    .orderBy(desc(posts.createdAt));

  return { board, posts: postRows };
};

import type { Actions, PageServerLoad } from './$types';
import { and, desc, eq } from 'drizzle-orm';
import { boards, posts } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireAdmin } from '$lib/server/guards';

export const load: PageServerLoad = async (event) => {
  requireAdmin(event);
  const boardId = Number(event.url.searchParams.get('boardId') ?? '0');
  const boardRows = await db.query.boards.findMany({ orderBy: (t, { asc }) => [asc(t.id)] });

  const whereClause = boardId ? eq(posts.boardId, boardId) : undefined;
  const postRows = await db.query.posts.findMany({
    where: whereClause,
    orderBy: (t, { desc }) => [desc(t.createdAt)],
    limit: 200
  });

  return { boards: boardRows, posts: postRows, boardId };
};

export const actions: Actions = {
  softDelete: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const postId = String(form.get('postId') ?? '');
    await db.update(posts).set({ status: 'admin_deleted', updatedAt: new Date() }).where(eq(posts.id, postId));
    return { deleted: true };
  }
};

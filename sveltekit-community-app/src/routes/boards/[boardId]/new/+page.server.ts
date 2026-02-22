import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { ulid } from 'ulid';
import { boards, posts } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireApprovedMember } from '$lib/server/guards';

export const load: PageServerLoad = async ({ params }) => {
  const boardId = Number(params.boardId);
  const board = await db.query.boards.findFirst({ where: eq(boards.id, boardId) });
  return { board };
};

export const actions: Actions = {
  default: async (event) => {
    const member = requireApprovedMember(event);
    const boardId = Number(event.params.boardId);
    const form = await event.request.formData();
    const title = String(form.get('title') ?? '').trim();
    const bodyMarkdown = String(form.get('bodyMarkdown') ?? '').trim();
    const status = String(form.get('status') ?? 'draft') as 'draft' | 'published';

    if (!title || !bodyMarkdown) return fail(400, { message: '제목/본문을 입력하세요.' });

    const id = ulid();
    await db.insert(posts).values({
      id,
      boardId,
      authorMemberId: member.id,
      title,
      bodyMarkdown,
      status,
      likes: 0
    });

    throw redirect(302, `/posts/${id}`);
  }
};

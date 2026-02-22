import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { and, eq } from 'drizzle-orm';
import { likes, posts } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireApprovedMember } from '$lib/server/guards';

export const load: PageServerLoad = async ({ params, locals }) => {
  const post = await db.query.posts.findFirst({ where: eq(posts.id, params.postId) });
  if (!post || (post.status !== 'published' && post.status !== 'draft')) return { post: null, liked: false };

  let liked = false;
  if (locals.member) {
    const like = await db.query.likes.findFirst({
      where: and(eq(likes.postId, post.id), eq(likes.memberId, locals.member.id))
    });
    liked = Boolean(like);
  }

  return { post, liked };
};

export const actions: Actions = {
  like: async (event) => {
    const member = requireApprovedMember(event);
    const postId = event.params.postId;

    const existing = await db.query.likes.findFirst({ where: and(eq(likes.memberId, member.id), eq(likes.postId, postId)) });
    if (existing) return fail(409, { message: '이미 좋아요를 눌렀습니다.' });

    await db.transaction(async (tx) => {
      await tx.insert(likes).values({ memberId: member.id, postId });
      await tx
        .update(posts)
        .set({ likes: (await tx.query.posts.findFirst({ where: eq(posts.id, postId) }))!.likes + 1, updatedAt: new Date() })
        .where(eq(posts.id, postId));
    });

    return { success: true };
  },
  delete: async (event) => {
    const member = requireApprovedMember(event);
    const postId = event.params.postId;

    const post = await db.query.posts.findFirst({ where: eq(posts.id, postId) });
    if (!post) return fail(404, { message: 'post not found' });
    if (post.authorMemberId !== member.id) return fail(403, { message: '본인 글만 삭제 가능합니다.' });

    await db.update(posts).set({ status: 'member_deleted', updatedAt: new Date() }).where(eq(posts.id, postId));
    throw redirect(302, '/');
  }
};

import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { posts } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireApprovedMember } from '$lib/server/guards';

export const load: PageServerLoad = async ({ params }) => {
  const post = await db.query.posts.findFirst({ where: eq(posts.id, params.postId) });
  return { post };
};

export const actions: Actions = {
  default: async (event) => {
    const member = requireApprovedMember(event);
    const postId = event.params.postId;
    const post = await db.query.posts.findFirst({ where: eq(posts.id, postId) });

    if (!post) return fail(404, { message: 'post not found' });
    if (post.authorMemberId !== member.id) return fail(403, { message: '본인 글만 수정 가능합니다.' });

    const form = await event.request.formData();
    const title = String(form.get('title') ?? '').trim();
    const bodyMarkdown = String(form.get('bodyMarkdown') ?? '').trim();
    const status = String(form.get('status') ?? post.status) as 'draft' | 'published';

    await db.update(posts).set({ title, bodyMarkdown, status, updatedAt: new Date() }).where(eq(posts.id, postId));
    throw redirect(302, `/posts/${postId}`);
  }
};

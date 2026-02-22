import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq, inArray } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { redis } from '$lib/server/redis';
import { requireAdmin } from '$lib/server/guards';

export const load: PageServerLoad = async (event) => {
  requireAdmin(event);
  const rows = await db.query.members.findMany({ orderBy: (t, { desc }) => [desc(t.createdAt)] });
  const onlineIds = (await redis.keys('online:member:*')).map((key) => key.split(':').pop());
  return { members: rows, onlineIds };
};

export const actions: Actions = {
  approve: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const memberId = String(form.get('memberId') ?? '');
    await db.update(members).set({ approvalStatus: 'approved' }).where(eq(members.id, memberId));
    return { done: true };
  },
  reject: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const memberId = String(form.get('memberId') ?? '');
    await db.update(members).set({ approvalStatus: 'rejected' }).where(eq(members.id, memberId));
    return { done: true };
  }
};

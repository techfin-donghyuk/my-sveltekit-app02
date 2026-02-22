import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { boards } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireAdmin } from '$lib/server/guards';

export const load: PageServerLoad = async (event) => {
  requireAdmin(event);
  return {
    boards: await db.query.boards.findMany({ orderBy: (t, { asc }) => [asc(t.id)] })
  };
};

export const actions: Actions = {
  create: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const i18nKey = String(form.get('i18nKey') ?? '').trim();
    await db.insert(boards).values({ i18nKey, isActive: true });
    return { created: true };
  },
  deactivate: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const id = Number(form.get('id') ?? '0');
    await db.update(boards).set({ isActive: false }).where(eq(boards.id, id));
    return { deactivated: true };
  }
};

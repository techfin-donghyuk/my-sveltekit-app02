import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { images } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireAdmin } from '$lib/server/guards';
import { hardDeleteImage } from '$lib/server/images';

export const load: PageServerLoad = async (event) => {
  requireAdmin(event);
  const rows = await db.query.images.findMany({ orderBy: (t, { desc }) => [desc(t.createdAt)], limit: 300 });
  return { images: rows };
};

export const actions: Actions = {
  softDelete: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const id = String(form.get('id') ?? '');
    await db.update(images).set({ isActive: false }).where(eq(images.id, id));
    return { done: true };
  },
  hardDelete: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const id = String(form.get('id') ?? '');
    const row = await db.query.images.findFirst({ where: eq(images.id, id) });
    if (row) {
      try {
        await hardDeleteImage(row.storagePath);
      } catch (e) {
        console.error('file delete failed', e);
      }
      await db.delete(images).where(eq(images.id, id));
    }
    return { done: true };
  }
};

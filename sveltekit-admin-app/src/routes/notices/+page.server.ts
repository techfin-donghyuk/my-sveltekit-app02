import type { Actions, PageServerLoad } from './$types';
import { and, desc, eq } from 'drizzle-orm';
import { noticeTranslations, notices } from '@community/shared-core/schema';
import { ulid } from 'ulid';
import { db } from '$lib/server/db';
import { requireAdmin } from '$lib/server/guards';

export const load: PageServerLoad = async (event) => {
  requireAdmin(event);
  const noticeRows = await db.query.notices.findMany({ orderBy: (t, { desc }) => [desc(t.createdAt)] });
  const translationRows = await db.query.noticeTranslations.findMany({ orderBy: (t, { desc }) => [desc(t.updatedAt)] });
  return { notices: noticeRows, translations: translationRows };
};

export const actions: Actions = {
  createNotice: async (event) => {
    const admin = requireAdmin(event);
    const form = await event.request.formData();

    const languageCode = String(form.get('languageCode') ?? 'ko');
    const title = String(form.get('title') ?? '').trim();
    const bodyMarkdown = String(form.get('bodyMarkdown') ?? '').trim();
    const status = String(form.get('status') ?? 'draft') as 'draft' | 'published';

    const noticeId = ulid();
    await db.transaction(async (tx) => {
      await tx.insert(notices).values({ id: noticeId, status });
      await tx.insert(noticeTranslations).values({
        languageCode,
        noticeId,
        authorAdminId: admin.id,
        title,
        bodyMarkdown
      });
    });

    return { created: true };
  },
  updateTranslation: async (event) => {
    const admin = requireAdmin(event);
    const form = await event.request.formData();
    const id = String(form.get('id') ?? '');

    await db
      .update(noticeTranslations)
      .set({
        title: String(form.get('title') ?? '').trim(),
        bodyMarkdown: String(form.get('bodyMarkdown') ?? '').trim(),
        authorAdminId: admin.id,
        updatedAt: new Date()
      })
      .where(eq(noticeTranslations.id, id));

    return { updated: true };
  },
  deleteNotice: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    const noticeId = String(form.get('noticeId') ?? '');
    await db.update(notices).set({ status: 'deleted', updatedAt: new Date() }).where(eq(notices.id, noticeId));
    return { deleted: true };
  }
};

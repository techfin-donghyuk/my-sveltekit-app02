import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { eq } from 'drizzle-orm';
import { images, members } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { processAndStoreImage } from '$lib/server/images';

export const POST: RequestHandler = async ({ request, locals, url }) => {
  if (!locals.member) throw error(401, '로그인이 필요합니다.');

  const form = await request.formData();
  const file = form.get('file');
  const target = String(form.get('target') ?? 'community-post');

  if (!(file instanceof File)) {
    throw error(400, 'file is required');
  }

  const variant = target === 'member-profile' ? 'member-profile' : 'community-post';
  const stored = await processAndStoreImage(file, variant);

  const inserted = await db
    .insert(images)
    .values({
      authorMemberId: locals.member.id,
      storagePath: stored.relativePath,
      mimeType: stored.mimeType,
      sizeBytes: stored.sizeBytes,
      width: stored.width,
      height: stored.height,
      isActive: true
    })
    .returning({ id: images.id, path: images.storagePath });

  if (variant === 'member-profile') {
    await db.update(members).set({ profileImageId: inserted[0].id }).where(eq(members.id, locals.member.id));
  }

  return json({
    imageId: inserted[0].id,
    path: inserted[0].path,
    url: `${url.origin}/uploads/${variant}/${inserted[0].path.split('/').pop()}`
  });
};

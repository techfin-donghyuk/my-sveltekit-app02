import { unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { env } from '$env/dynamic/private';

export async function hardDeleteImage(storagePath: string) {
  if (!env.UPLOAD_BASE_DIR) throw new Error('UPLOAD_BASE_DIR is not set');
  const fullPath = join(env.UPLOAD_BASE_DIR, storagePath);
  await unlink(fullPath);
}

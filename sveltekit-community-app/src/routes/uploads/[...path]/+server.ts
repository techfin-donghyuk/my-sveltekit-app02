import { readFile } from 'node:fs/promises';
import { join, normalize } from 'node:path';
import { env } from '$env/dynamic/private';
import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
  if (!env.UPLOAD_BASE_DIR) throw error(500, 'UPLOAD_BASE_DIR not configured');
  const relative = normalize(params.path);
  const fullPath = join(env.UPLOAD_BASE_DIR, 'uploads', relative);

  if (!fullPath.startsWith(join(env.UPLOAD_BASE_DIR, 'uploads'))) {
    throw error(403, 'invalid path');
  }

  try {
    const data = await readFile(fullPath);
    const ext = fullPath.split('.').pop()?.toLowerCase();
    const mime = ext === 'webp' ? 'image/webp' : ext === 'png' ? 'image/png' : ext === 'gif' ? 'image/gif' : 'image/jpeg';
    return new Response(data, { headers: { 'Content-Type': mime, 'Cache-Control': 'public, max-age=31536000, immutable' } });
  } catch {
    throw error(404, 'not found');
  }
};

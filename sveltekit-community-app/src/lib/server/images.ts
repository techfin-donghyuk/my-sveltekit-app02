import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { ulid } from 'ulid';
import { env } from '$env/dynamic/private';
import { IMAGE_MIME_WHITELIST, getImageResizePolicy, shouldConvertToWebp } from '@community/shared-core/image';
import type { ImageVariant } from '@community/shared-core/types';

export type StoredImage = {
  relativePath: string;
  mimeType: string;
  sizeBytes: number;
  width: number;
  height: number;
};

export async function processAndStoreImage(file: File, variant: ImageVariant) {
  if (!env.UPLOAD_BASE_DIR) {
    throw new Error('UPLOAD_BASE_DIR is not set');
  }

  if (!IMAGE_MIME_WHITELIST.includes(file.type as (typeof IMAGE_MIME_WHITELIST)[number])) {
    throw new Error('Unsupported image MIME type');
  }

  const source = Buffer.from(await file.arrayBuffer());
  const resizePolicy = getImageResizePolicy(variant);

  let image = sharp(source).rotate().resize({
    width: resizePolicy.maxWidth,
    height: resizePolicy.maxHeight,
    fit: 'inside',
    withoutEnlargement: true
  });

  const useWebp = shouldConvertToWebp(file.type);
  const ext = useWebp ? 'webp' : file.type.split('/')[1] || 'bin';
  if (useWebp) image = image.webp({ quality: 82 });

  const output = await image.toBuffer({ resolveWithObject: true });
  const id = ulid();
  const fileName = `${id}.${ext}`;
  const relativePath = join('uploads', variant, fileName);
  const fullDir = join(env.UPLOAD_BASE_DIR, 'uploads', variant);

  await mkdir(fullDir, { recursive: true });
  await writeFile(join(env.UPLOAD_BASE_DIR, relativePath), output.data);

  return {
    relativePath,
    mimeType: useWebp ? 'image/webp' : file.type,
    sizeBytes: output.info.size,
    width: output.info.width,
    height: output.info.height
  } as StoredImage;
}

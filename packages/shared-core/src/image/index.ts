import type { ImageVariant } from '../types';

export const IMAGE_MIME_WHITELIST = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'] as const;

export function getImageResizePolicy(variant: ImageVariant) {
  if (variant === 'member-profile') {
    return { maxWidth: 160, maxHeight: 160 };
  }

  return { maxWidth: 1920, maxHeight: 1080 };
}

export function shouldConvertToWebp(mimeType: string) {
  return ['image/jpeg', 'image/png', 'image/gif'].includes(mimeType);
}

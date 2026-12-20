// Responsive image data for photos in public/images: the photo's real size and a srcset of the
// smaller copies made by scripts/sized-images.mjs (listed in .astro/sized-images.json).
// A photo not in the list (for example one uploaded while the dev server runs) is used as it is.
import fs from 'node:fs';
import path from 'node:path';
import { url } from './url';

type Entry = { width: number; height: number; widths: number[] };
let manifest: Record<string, Entry> | undefined;

function load(): Record<string, Entry> {
  if (!manifest) {
    try {
      manifest = JSON.parse(fs.readFileSync(path.resolve('.astro/sized-images.json'), 'utf8'));
    } catch {
      manifest = {};
    }
  }
  return manifest!;
}

export function imageData(src: string): { width?: number; height?: number; srcset?: string } {
  const entry = load()[src];
  if (!entry) return {};
  const base = src.replace(/^\/images\//, '').replace(/\.(webp|jpe?g|png)$/i, '');
  const srcset = entry.widths.length
    ? [...entry.widths.map((w) => `${url(`/images/_sized/${base}-${w}.webp`)} ${w}w`), `${url(src)} ${entry.width}w`].join(', ')
    : undefined;
  return { width: entry.width, height: entry.height, srcset };
}

// Link-preview image (og:image) for a page: the 1200×630 copy of the given photo when one was made,
// otherwise the site's default share image. Returns a root-relative path (add the base with url()).
export const DEFAULT_SHARE = '/images/share/default.jpg';
export function shareImage(src?: string): string {
  if (src && (load()[src] as Entry & { share?: boolean } | undefined)?.share) {
    return `/images/_sized/${src.replace(/^\/images\//, '').replace(/\.(webp|jpe?g|png)$/i, '')}-share.jpg`;
  }
  return DEFAULT_SHARE;
}

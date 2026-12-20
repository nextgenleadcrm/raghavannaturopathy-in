// Smaller copies of the site's photos, for responsive images (docs/plan/08-site-improvement-plan.md, B3).
// For every photo in public/images at least MIN_WIDTH wide (CMS uploads included), writes WebP copies
// at the WIDTHS below to public/images/_sized/<same path>-<width>.webp, a 1200×630 link-preview copy
// (<same path>-share.jpg, used for og:image by src/lib/img.ts shareImage), and a list of every photo with
// its size and copies to .astro/sized-images.json, which src/lib/img.ts reads to build srcset.
// Photos stay where they are, so content files and the CMS keep their paths. Copies are made again
// only when the photo is newer than its copy. Runs before every dev start and build (astro.config.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve('public/images');
const OUT = path.join(ROOT, '_sized');
const MANIFEST = path.resolve('.astro/sized-images.json');
const WIDTHS = [480, 800, 1200];
const MIN_WIDTH = 700;
const RASTER = /\.(webp|jpe?g|png)$/i;
const SKIP = new Set(['_sized', 'icons', 'share']);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.isDirectory()) return SKIP.has(e.name) ? [] : walk(path.join(dir, e.name));
    return RASTER.test(e.name) && !/^logo\./.test(e.name) ? [path.join(dir, e.name)] : [];
  });

export async function makeSizedImages(logger = console) {
  let sharp;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    logger.warn('sharp is not installed: photos are served at full size only.');
    return;
  }
  const manifest = {};
  let made = 0;
  for (const file of walk(ROOT)) {
    const rel = path.relative(ROOT, file).split(path.sep).join('/');
    const { width, height } = await sharp(file).metadata();
    if (!width || !height) continue;
    const entry = { width, height, widths: [] };
    manifest[`/images/${rel}`] = entry;
    if (width < MIN_WIDTH) continue;
    const base = rel.replace(RASTER, '');
    const srcTime = fs.statSync(file).mtimeMs;
    for (const w of WIDTHS.filter((w) => w < width)) {
      const out = path.join(OUT, `${base}-${w}.webp`);
      if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < srcTime) {
        fs.mkdirSync(path.dirname(out), { recursive: true });
        await sharp(file).resize({ width: w }).webp({ quality: 78, effort: 5 }).toFile(out);
        made++;
      }
      entry.widths.push(w);
    }
    // Link-preview copy (WhatsApp, Facebook): 1200×630 JPEG, the size and format every app shows.
    const share = path.join(OUT, `${base}-share.jpg`);
    if (!fs.existsSync(share) || fs.statSync(share).mtimeMs < srcTime) {
      fs.mkdirSync(path.dirname(share), { recursive: true });
      await sharp(file).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(share);
      made++;
    }
    entry.share = true;
  }
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));
  logger.info(`Sized images: ${Object.keys(manifest).length} photos, ${made} new copies.`);
}

// Run on its own: node scripts/sized-images.mjs
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await makeSizedImages();
}

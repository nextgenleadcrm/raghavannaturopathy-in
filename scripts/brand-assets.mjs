// One-off: makes the site icons and the default link-preview image from the clinic logo
// (public/images/logo.png). Run again only when the logo changes: node scripts/brand-assets.mjs
// Outputs (committed): public/icons/icon-{32,180,192,512}.png and public/images/share/default.jpg.
// The icons use the lotus mark only (top of the logo); the name would be unreadable at icon size.
import fs from 'node:fs';
import sharp from 'sharp';

const LOGO = 'public/images/logo.png';
const NAVY = '#2e3192';
fs.mkdirSync('public/icons', { recursive: true });
fs.mkdirSync('public/images/share', { recursive: true });

const { width, height } = await sharp(LOGO).metadata();
// Lotus mark: the centre of the logo above the word RAGHAVAN (measured on the 1410×722 file).
const sx = width / 1410, sy = height / 722;
const mark = await sharp(LOGO)
  .extract({ left: Math.round(405 * sx), top: 0, width: Math.round(600 * sx), height: Math.round(415 * sy) })
  .toBuffer();

for (const size of [32, 180, 192, 512]) {
  const pad = Math.round(size * (size <= 32 ? 0.04 : 0.14));
  const inner = await sharp(mark).resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: '#fff' }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 3, background: '#fff' } })
    .composite([{ input: inner, gravity: 'center' }])
    .png()
    .toFile(`public/icons/icon-${size}.png`);
}

// Default share image: the full logo on a white card, on the brand blue.
const card = await sharp(LOGO).resize(760, 400, { fit: 'contain', background: '#fff' }).extend({ top: 40, bottom: 40, left: 60, right: 60, background: '#fff' }).toBuffer();
const rounded = Buffer.from('<svg width="880" height="480"><rect width="880" height="480" rx="28" fill="#fff"/></svg>');
const cardRounded = await sharp(card).composite([{ input: rounded, blend: 'dest-in' }]).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: NAVY } })
  .composite([{ input: cardRounded, gravity: 'center' }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile('public/images/share/default.jpg');
console.log('Icons and share image written.');

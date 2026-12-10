/**
 * Build the Open Graph share images.
 *
 * Two reasons these are not just the WebP files the pages already use:
 *
 *  - Format. Link-preview scrapers are not browsers. X handles WebP, but
 *    LinkedIn in particular is unreliable with it and will often show no
 *    image at all. JPEG is the safe choice for this one job.
 *  - Shape. Preview cards are 1.91:1. Handing them a 16:9 or 3:2 source lets
 *    each platform crop differently, so the images are produced at the
 *    canonical 1200x630 instead.
 *
 *   node scripts/og-images.mjs
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const OUT = 'public/og';
const W = 1200;
const H = 630;

const JOBS = [
  { from: 'public/media/trophies/t053-gold-trophy-setting-1920.webp', to: 'home.jpg' },
  { from: 'public/assets/images/hero_cinematic_studio-1376.webp', to: 'studio.jpg' },
  { from: 'public/media/projects/ess-screen-01-1920.webp', to: 'work.jpg', position: 'top' },
  { from: 'public/media/trophies/t003-series-trophy-with-captains-1920.webp', to: 'trophies.jpg' }
];

await mkdir(OUT, { recursive: true });

for (const job of JOBS) {
  const info = await sharp(job.from)
    .resize({ width: W, height: H, fit: 'cover', position: job.position ?? 'centre' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${OUT}/${job.to}`);
  console.log(`  ${job.to.padEnd(13)} ${W}x${H}  ${Math.round(info.size / 1024)}KB`);
}

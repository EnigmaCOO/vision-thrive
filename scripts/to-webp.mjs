/**
 * Convert source photographs to responsive WebP.
 *
 * Phase C of docs/landing-redesign-plan.md. The trophy and project libraries
 * were already WebP at 640/1280/1920; this brings the remaining JPEGs in
 * public/assets/images to the same shape, so every <img> on the site can
 * carry a srcset instead of shipping one oversized file to every device.
 *
 *   node scripts/to-webp.mjs public/assets/images
 *
 * Originals are left on disk: deleting them is a separate, deliberate step,
 * and git keeps them either way.
 */
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) {
  console.error('usage: node scripts/to-webp.mjs <directory>');
  process.exit(1);
}

const WIDTHS = [640, 1280, 1920];
const QUALITY = 76;

const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f));
let before = 0;
let afterLargest = 0;

for (const f of files) {
  const src = path.join(dir, f);
  const srcSize = (await stat(src)).size;
  before += srcSize;

  const meta = await sharp(src).metadata();
  // Strip the generator's timestamp suffix so the names are readable.
  const base = f.replace(/\.(jpe?g|png)$/i, '').replace(/_\d{10,}$/, '');

  console.log(`\n${f}  (${meta.width}x${meta.height}, ${Math.round(srcSize / 1024)}KB)`);

  let largest = 0;
  const seen = new Set();
  for (const w of WIDTHS) {
    const target = Math.min(w, meta.width); // never upscale
    if (seen.has(target)) continue;
    seen.add(target);
    const out = path.join(dir, `${base}-${target}.webp`);
    const info = await sharp(src).resize({ width: target }).webp({ quality: QUALITY, effort: 5 }).toFile(out);
    largest = Math.max(largest, info.size);
    console.log(`   -> ${path.basename(out)}  ${Math.round(info.size / 1024)}KB`);
  }
  afterLargest += largest;
}

console.log(
  `\nOriginals ${Math.round(before / 1024)}KB  ->  largest WebP variant each ${Math.round(
    afterLargest / 1024
  )}KB`
);

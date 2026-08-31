/**
 * Crops the photo out of each fundraiser / artist-spotlight card mockup and
 * installs it into `public/photos/`, sized to the Past Events card aspect.
 *
 *   node scripts/extract-fundraiser-photos.mjs
 *
 * Source: `rupaworks assets/fundrasiers1.png`, `fundraisers2.png`,
 * `fundraisers3.png`, `artistspotlight.png` — each a full card (photo +
 * lime heading + date + description) exported from the Canva reference, not
 * a bare photo. CROPS below are the pixel box of just the photo half of each
 * card, hand-measured against a coordinate grid overlaid on each source
 * (see the git history of this file for the measuring pass); the text half
 * is transcribed separately into `lib/content.ts`, it isn't re-extracted
 * from the raster here.
 *
 * If the source mockups ever change, re-measure the boxes — this script
 * does not auto-detect card boundaries.
 */

import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "rupaworks assets";
const OUT = "public/photos";
// Card photo is fit into a 492:283 box with `object-cover` (see
// components/sections/past-events.tsx) — crop to that ratio so nothing
// unexpected gets cut off at render time.
const RATIO = 492 / 283;

const CROPS = [
  { file: "fundrasiers1.png", name: "fundraiser-slime-booth", box: [92, 82, 498, 210] },
  { file: "fundrasiers1.png", name: "fundraiser-bake-sale-i", box: [92, 338, 498, 213] },
  { file: "fundrasiers1.png", name: "fundraiser-silent-art-auction", box: [92, 593, 498, 213] },
  { file: "fundraisers2.png", name: "fundraiser-doodle-photobooth-i", box: [2, 2, 528, 223] },
  { file: "fundraisers2.png", name: "fundraiser-merchandise-booth", box: [2, 248, 528, 232] },
  { file: "fundraisers2.png", name: "fundraiser-doodle-photobooth-ii", box: [10, 515, 512, 225] },
  { file: "fundraisers3.png", name: "fundraiser-bake-sale-ii", box: [9, 9, 514, 252] },
  { file: "artistspotlight.png", name: "artist-spotlight-redmiller-blood", box: [9, 9, 514, 300] },
];

async function main() {
  await mkdir(OUT, { recursive: true });
  for (const { file, name, box: [left, top, width, height] } of CROPS) {
    const src = `${SRC}/${file}`;
    const cropped = await sharp(src).extract({ left, top, width, height }).toBuffer();

    // Re-crop to the card ratio (cover-style: crop the longer dimension)
    // before the final resize, so `object-cover` in the browser never has
    // to trim a different edge than what we previewed here.
    const targetH = Math.round(width / RATIO);
    const final = await sharp(cropped)
      .resize(width, Math.min(targetH, height), { fit: "cover", position: "attention" })
      .resize(1000, Math.round(1000 / RATIO))
      .webp({ quality: 84 })
      .toFile(`${OUT}/${name}.webp`);

    console.log(`${name}.webp  ${final.width}x${final.height}  ${(final.size / 1024).toFixed(0)}kB  <- ${file}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

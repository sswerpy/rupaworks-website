/**
 * Builds the scroll-progress brush strip from the original artwork.
 *
 *   node scripts/build-progress-bar.mjs
 *
 * Source: `rupaworks assets/progress bar/` (any single image in there).
 * Output: `public/doodles/progress-bar.png`
 *
 * Two things happen to the original, and both matter:
 *
 * 1. It is emitted as a WHITE-on-transparent *alpha mask*, not as coloured
 *    artwork. The bar is painted by `mask-image` over `background: var(--color-lime)`
 *    in globals.css, so the colour comes from the design token rather than
 *    being baked into a raster. (The supplied PNG is #bdff00 — close to, but
 *    not, the brand #b8ff03.) It also degrades well: a browser without mask
 *    support just renders a plain lime bar.
 *
 * 2. It is mirror-tiled — the trimmed strip followed by a horizontally
 *    flipped copy of itself. The brush is cut mid-stroke at both ends, so a
 *    plain `repeat-x` would butt two unrelated edges together. Mirroring makes
 *    every seam match its neighbour by construction, so the strip can repeat
 *    across any viewport width with no visible join.
 */

import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import { join, extname } from "node:path";

const SRC_DIR = "rupaworks assets/progress bar";
const OUT = "public/doodles/progress-bar.png";
const EXT = new Set([".png", ".webp", ".jpg", ".jpeg", ".tif", ".tiff"]);

async function main() {
  let entries = [];
  try {
    entries = (await readdir(SRC_DIR)).filter((f) => EXT.has(extname(f).toLowerCase()));
  } catch {
    console.error(`Missing "${SRC_DIR}/" — drop the progress-bar artwork in there.`);
    process.exit(1);
  }
  if (!entries.length) {
    console.error(`No image in "${SRC_DIR}/".`);
    process.exit(1);
  }
  if (entries.length > 1) {
    console.log(`Note: ${entries.length} images present, using "${entries[0]}".`);
  }

  const src = join(SRC_DIR, entries[0]);

  // Trim the transparent padding so the strip's own height *is* the bar height —
  // otherwise `mask-size: auto 100%` would scale invisible padding into the box.
  const half = await sharp(src).trim({ threshold: 1 }).png().toBuffer();
  const { width, height } = await sharp(half).metadata();

  // Recolour every pixel to white, keeping the original alpha as the mask.
  const alpha = await sharp(half).ensureAlpha().extractChannel("alpha").raw().toBuffer();
  const mask = await sharp({
    create: { width, height, channels: 3, background: { r: 255, g: 255, b: 255 } },
  })
    .joinChannel(alpha, { raw: { width, height, channels: 1 } })
    .png()
    .toBuffer();

  const flipped = await sharp(mask).flop().png().toBuffer();

  await mkdir("public/doodles", { recursive: true });
  const info = await sharp({
    create: {
      width: width * 2,
      height,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    },
  })
    .composite([
      { input: mask, left: 0, top: 0 },
      { input: flipped, left: width, top: 0 },
    ])
    .png({ palette: true, compressionLevel: 9 })
    .toFile(OUT);

  console.log(
    `${OUT}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)}kB` +
      `   <- ${src} (${width}x${height}, mirror-tiled)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

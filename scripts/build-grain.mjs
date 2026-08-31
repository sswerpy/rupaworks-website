/**
 * Builds the site-wide grain overlay from the real brand texture.
 *
 *   node scripts/build-grain.mjs
 *
 * Source: `rupaworks assets/rupaworks-grain/noise.png` — a 4000x4000 RGBA
 * speckle texture (dark navy/blue flecks on transparent). Statistically
 * uniform across the whole file (checked: per-channel mean is identical in
 * every region sampled), so any square crop tiles without a visible seam —
 * unlike the progress-bar brush stroke, this is stochastic noise, not a
 * directional mark.
 *
 * Output: `public/doodles/grain.webp`, a 180x180 tile. That size is a
 * deliberate trade-off: this overlay applies to `body::after` — literally
 * every page — so it costs a real network request where the previous
 * procedural SVG (a tiny inline data-uri) cost none. 180px keeps the file
 * around 10kB while still reading as fine grain at the on-screen tile size
 * set in app/globals.css; a larger crop looked no different tiled but cost
 * 10x the bytes.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "rupaworks assets/rupaworks-grain/noise.png";
const OUT = "public/doodles/grain.webp";
const TILE = 180;
// Cropped from the interior, away from any edge artifacts.
const CROP = { left: 1200, top: 1200, width: TILE, height: TILE };

await mkdir("public/doodles", { recursive: true });

const info = await sharp(SRC)
  .extract(CROP)
  .webp({ quality: 70, alphaQuality: 75, effort: 6 })
  .toFile(OUT);

console.log(`${OUT}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)}kB`);

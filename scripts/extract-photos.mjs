/**
 * One-off asset extraction.
 *
 * The only photos RupaWorks handed over are baked into the Canva reference
 * screenshots under `reference/`. This script crops them out into
 * `public/photos/` so the site has real imagery. Outputs are committed —
 * you only need to re-run this if the reference screenshots change.
 *
 *   node scripts/extract-photos.mjs
 *
 * Geometry below was derived by profiling column/row luminance across the
 * reference PNGs, not by eyeballing. Every event photo occupies a 492px-wide
 * column at a uniform 283px height; the three list screenshots overlap by
 * 43 rows with a 5px horizontal offset between captures.
 *
 * NOTE: `reference/01-hero/hero-section.png` is deliberately NOT used. The
 * logo, scribbles and starbursts are composited *on top of* the classroom
 * photo there, so no region of it is free of baked-in artwork (the cleanest
 * 500x281 window still measures 3.6% brand-colour pixels). The hero instead
 * reuses a real workshop photo. A clean original hero photo from Alwin is
 * the proper fix — see docs/ROADMAP.md Phase 00.
 */

import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const REF = "reference/02-past-events";
const OUT = "public/photos";

const PHOTO_W = 492;
const PHOTO_H = 283;

/** Simple crops: [id, sourceFile, left, top, alt-describing filename] */
const CROPS = [
  ["srmp11-i", `${REF}/past-events-list-1.png`, 93, 113],
  ["srmp11-ii", `${REF}/past-events-list-1.png`, 93, 432],
  ["sarijadi179-i", `${REF}/past-events-list-2.png`, 88, 289],
  ["sarijadi179-ii", `${REF}/past-events-list-2.png`, 88, 606],
  ["sarijadi179-iii", `${REF}/past-events-list-3.png`, 93, 204],
  ["sarijadi179-iv", `${REF}/past-events-list-3.png`, 93, 518],
];

/**
 * SRMP 11 Workshop III straddles the seam between list-1 and list-2.
 * list-1 rows 843..885 are identical to list-2 rows 0..42 (mean abs channel
 * diff 4.1 at a 5px horizontal offset), so the photo reconstructs exactly as
 * 92 unique rows from list-1 followed by 191 rows from list-2.
 */
const STITCH = {
  id: "srmp11-iii",
  top: { file: `${REF}/past-events-list-1.png`, left: 93, top: 751, height: 92 },
  bottom: { file: `${REF}/past-events-list-2.png`, left: 88, top: 0, height: 191 },
};

/**
 * Hero background. Derived from a real workshop photo rather than the hero
 * reference screenshot — see the note at the top of this file.
 */
const HERO = {
  id: "hero-workshop",
  from: "srmp11-i",
  width: 1476,
  height: 849,
  blur: 2.5,
};

/** The resources panel photo — a RupaWorks session, cleanly isolated. */
const RESOURCES = {
  id: "resources-workshop",
  file: "reference/04-resources/art-resources-2.png",
  left: 75,
  top: 40,
  width: 492,
  height: 320,
};

const webp = (pipeline, out) =>
  pipeline.webp({ quality: 82, effort: 5 }).toFile(`${OUT}/${out}.webp`);

async function main() {
  await mkdir(OUT, { recursive: true });

  for (const [id, file, left, top] of CROPS) {
    const info = await webp(
      sharp(file).extract({ left, top, width: PHOTO_W, height: PHOTO_H }),
      id,
    );
    console.log(`  ${id}.webp  ${PHOTO_W}x${PHOTO_H}  ${(info.size / 1024).toFixed(0)}kB`);
  }

  const topBuf = await sharp(STITCH.top.file)
    .extract({ ...STITCH.top, width: PHOTO_W })
    .png()
    .toBuffer();
  const bottomBuf = await sharp(STITCH.bottom.file)
    .extract({ ...STITCH.bottom, width: PHOTO_W })
    .png()
    .toBuffer();

  const stitched = await webp(
    sharp({
      create: {
        width: PHOTO_W,
        height: PHOTO_H,
        channels: 3,
        background: { r: 15, g: 26, b: 46 },
      },
    }).composite([
      { input: topBuf, left: 0, top: 0 },
      { input: bottomBuf, left: 0, top: STITCH.top.height },
    ]),
    STITCH.id,
  );
  console.log(
    `  ${STITCH.id}.webp  ${PHOTO_W}x${PHOTO_H}  ${(stitched.size / 1024).toFixed(0)}kB  (stitched across the list-1/list-2 seam)`,
  );

  const res = await webp(sharp(RESOURCES.file).extract(RESOURCES), RESOURCES.id);
  console.log(
    `  ${RESOURCES.id}.webp  ${RESOURCES.width}x${RESOURCES.height}  ${(res.size / 1024).toFixed(0)}kB`,
  );

  // Hero background: an upscaled, softly-blurred workshop photo. The source
  // crop is only 492px wide, so it is enlarged here rather than letting the
  // browser stretch a thumbnail. The blur is baked in — it doubles as a
  // depth-of-field effect behind the wordmark and shrinks the file.
  const hero = await webp(
    sharp(`${OUT}/${HERO.from}.webp`)
      .resize(HERO.width, HERO.height, { fit: "cover", kernel: "lanczos3" })
      .blur(HERO.blur),
    HERO.id,
  );
  console.log(
    `  ${HERO.id}.webp  ${HERO.width}x${HERO.height}  ${(hero.size / 1024).toFixed(0)}kB  (upscaled from ${HERO.from})`,
  );
}

main().then(
  () => console.log("\nDone — photos written to public/photos/"),
  (err) => {
    console.error(err);
    process.exit(1);
  },
);

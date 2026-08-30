/**
 * Installs the real RupaWorks photos into the site.
 *
 *   node scripts/import-assets.mjs
 *
 * Drop the originals into `rupaworks assets/` (any subfolder depth, any of
 * .jpg/.jpeg/.png/.webp/.avif/.heic) named after the slots listed in SLOTS
 * below, then run this. Files are resized, converted to webp and written to
 * `public/photos/` under the exact names lib/content.ts already points at, so
 * no component or content edit is needed.
 *
 * Matching is on the filename stem, case- and separator-insensitive:
 * "SRMP 11 - Workshop I.jpg", "srmp11_i.png" and "srmp11-i.webp" all land in
 * the same slot. Anything unrecognised is reported rather than silently
 * ignored, and any slot with no file keeps whatever is already in
 * public/photos/ — so a partial drop is safe.
 *
 * Until the originals arrive, public/photos/ holds crops pulled out of the
 * Canva reference screenshots by scripts/extract-photos.mjs. Those are
 * screenshot-grade stand-ins; this script is how they get replaced.
 */

import sharp from "sharp";
import { readdir, mkdir, readFile } from "node:fs/promises";
import { join, extname, basename } from "node:path";

const SRC = "rupaworks assets";
const MANIFEST = "scripts/selected-photos.json";
const OUT = "public/photos";
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);

/**
 * width/height are the *maximum* box the image is fitted into. Event cards and
 * the resources panel are cropped to a fixed ratio (the layout reserves that
 * aspect, so anything else would letterbox); the hero and team photos are
 * fitted without cropping.
 */
const SLOTS = [
  { name: "hero-workshop", aliases: ["hero", "herophoto", "heroworkshop"], width: 2000, height: 1150, crop: true },
  { name: "srmp11-i", aliases: ["srmp11workshopi", "srmp11i", "srmp111"], width: 1200, height: 690, crop: true },
  { name: "srmp11-ii", aliases: ["srmp11workshopii", "srmp11ii", "srmp112"], width: 1200, height: 690, crop: true },
  { name: "srmp11-iii", aliases: ["srmp11workshopiii", "srmp11iii", "srmp113"], width: 1200, height: 690, crop: true },
  { name: "sarijadi179-i", aliases: ["sdnsarijadi179workshopi", "sarijadi179i", "sarijadii", "sarijadi1791"], width: 1200, height: 690, crop: true },
  { name: "sarijadi179-ii", aliases: ["sdnsarijadi179workshopii", "sarijadi179ii", "sarijadiii", "sarijadi1792"], width: 1200, height: 690, crop: true },
  { name: "sarijadi179-iii", aliases: ["sdnsarijadi179workshopiii", "sarijadi179iii", "sarijadiiii", "sarijadi1793"], width: 1200, height: 690, crop: true },
  { name: "sarijadi179-iv", aliases: ["sdnsarijadi179workshopiv", "sarijadi179iv", "sarijadiiv", "sarijadi1794"], width: 1200, height: 690, crop: true },
  { name: "resources-workshop", aliases: ["resources", "artresources", "resourcesworkshop"], width: 1000, height: 650, crop: true },
  { name: "team-valerie", aliases: ["valerie", "valeriesastrasumita"], width: 800, height: 800, crop: true },
  { name: "team-jane", aliases: ["jane", "janeji"], width: 800, height: 800, crop: true },
  { name: "team-michelle", aliases: ["michelle", "michelletedjalaksana"], width: 800, height: 800, crop: true },
  { name: "team-keanu", aliases: ["keanu", "keanudjauhari"], width: 800, height: 800, crop: true },
];

/** "SRMP 11 – Workshop I.jpg" -> "srmp11workshopi" */
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

async function walk(dir) {
  const out = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else if (EXT.has(extname(e.name).toLowerCase())) out.push(full);
  }
  return out;
}

/**
 * The curated slot -> source-file map. Takes priority over filename matching,
 * so a deliberate pick is never overridden by a same-named file turning up.
 */
async function loadManifest() {
  try {
    const raw = JSON.parse(await readFile(MANIFEST, "utf8"));
    return Object.fromEntries(
      Object.entries(raw).filter(([k]) => !k.startsWith("_")),
    );
  } catch {
    return {};
  }
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const files = await walk(SRC);
  const manifest = await loadManifest();

  if (!files.length) {
    console.log(
      `No images found in "${SRC}/".\n` +
        "Drop the originals in there (see the slot names in this script) and re-run.",
    );
    return;
  }

  console.log(`Found ${files.length} image(s) in "${SRC}/"\n`);

  const used = new Set();
  const filled = [];

  for (const slot of SLOTS) {
    let match;
    if (manifest[slot.name]) {
      const wanted = join(SRC, manifest[slot.name]);
      match = files.find((f) => f === wanted);
      if (!match) {
        console.log(`  ! ${slot.name}: manifest points at a missing file — ${manifest[slot.name]}`);
        continue;
      }
    } else {
      const keys = [normalize(slot.name), ...slot.aliases.map(normalize)];
      match = files.find(
        (f) => !used.has(f) && keys.includes(normalize(basename(f, extname(f)))),
      );
    }
    if (!match) continue;
    used.add(match);

    const info = await sharp(match)
      .rotate() // honour EXIF orientation from phone cameras
      .resize(slot.width, slot.height, {
        fit: slot.crop ? "cover" : "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 84, effort: 5 })
      .toFile(`${OUT}/${slot.name}.webp`);

    filled.push(slot.name);
    console.log(
      `  ${slot.name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}kB   <- ${match}`,
    );
  }

  const missing = SLOTS.filter((s) => !filled.includes(s.name)).map((s) => s.name);
  // Only surface stray files when nothing was curated — with a manifest in
  // play, hundreds of unpicked originals is the normal case, not a problem.
  const unmatched = Object.keys(manifest).length
    ? []
    : files.filter((f) => !used.has(f));

  if (missing.length) {
    console.log(
      `\nNo file supplied for: ${missing.join(", ")}` +
        "\n  (whatever is already in public/photos/ for these is left untouched)",
    );
  }
  if (unmatched.length) {
    console.log("\nDidn't recognise these — rename them to a slot name above:");
    for (const f of unmatched) console.log(`  ${f}`);
  }

  console.log(
    "\nTeam photos are optional: a team card only renders one if the member has" +
      "\n`image` set in lib/content.ts. Point it at /photos/team-<name>.webp to switch on.",
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

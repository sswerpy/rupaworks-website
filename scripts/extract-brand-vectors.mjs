/**
 * Extracts the decorative vector artwork out of `rupaworks assets/RW assets.pdf`
 * into site assets.
 *
 *   node scripts/extract-brand-vectors.mjs
 *
 * The scribbles, star-bursts and flowers are vector paths in the PDF's page
 * content streams, not embedded images — so this implements just enough of the
 * PDF imaging model to read them: path construction (m, l, c, v, y, h, re), the
 * fill operators, the CTM stack (q, Q, cm) and non-stroking colour (g, rg, k).
 * Text, shading and clipping are ignored; none of the decorative art needs them.
 *
 * Outputs are committed, so this only needs re-running if the asset PDF changes
 * or a new shape is wanted. Add one by finding its object/path index in the
 * console listing and adding it to CHOSEN.
 *
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import zlib from "node:zlib";
import sharp from "sharp";

const PDF = "rupaworks assets/RW assets.pdf";
const PUB = "public/doodles";
const INLINE_OUT = "scripts/brand-vectors.json";

/**
 * `inline: true` -> collected into scripts/brand-vectors.json for the component
 * `file: true`   -> written to public/doodles as SVG (too much path data to inline)
 * `raster: N`    -> rasterised to an NxN webp with alpha. For the painterly
 *                   burst on page 1: 46,500 bezier points is 437kB of path
 *                   data, and it is a texture, not a crisp shape — a 900px
 *                   webp is a twentieth of the size and indistinguishable.
 *
 * Shapes are keyed by the object that draws them; the page each object belongs
 * to (matching the asset PDF's own page numbering) is noted for reference:
 *   page 1 -> obj 27   page 2 -> obj 29   page 3 -> obj 31
 *   page 4 -> obj 34   page 5 -> obj 36   page 8 -> obj 45
 */
const CHOSEN = {
  // page 1 — the big painterly burst
  "brush-burst": { src: "obj-27-p3", raster: 900 },
  // page 3 — clean spiky stars
  "star-spiky-a": { src: "obj-31-p3", inline: true },
  "star-spiky-b": { src: "obj-31-p2", inline: true },
  // page 5 — the flower trio
  "flower-lime": { src: "obj-36-p2", inline: true },
  "flower-sky": { src: "obj-36-p3", inline: true },
  "flower-orange": { src: "obj-36-p1", inline: true },
  // page 2 — rough brush marks
  "brush-star-a": { src: "obj-29-p4", file: true },
  "brush-star-b": { src: "obj-29-p6", file: true },
  "brush-blob": { src: "obj-29-p8", file: true },
  // page 4 — the scroll-cue arrow
  "arrow-down": { src: "obj-34-p5", file: true },
};

/* ---------------------------- PDF plumbing ---------------------------- */

const buf = readFileSync(PDF);
const lat = buf.toString("latin1");

function* contentStreams() {
  const re = /(\d+)\s+0\s+obj\s*<<([\s\S]*?)>>\s*stream\r?\n/g;
  let m;
  while ((m = re.exec(lat))) {
    const [, num, dict] = m;
    if (/\/Subtype\s*\/Image/.test(dict)) continue;
    const start = m.index + m[0].length;
    const end = lat.indexOf("endstream", start);
    if (end < 0) continue;
    let raw = buf.subarray(start, end);
    while (raw.length && (raw.at(-1) === 0x0a || raw.at(-1) === 0x0d))
      raw = raw.subarray(0, -1);
    let data;
    try { data = zlib.inflateSync(raw); }
    catch { try { data = zlib.inflateRawSync(raw); } catch { continue; } }
    yield { num, text: data.toString("latin1") };
  }
}

const mul = (a, b) => [
  a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3],
  a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3],
  a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5],
];
const hex = (r, g, b) =>
  "#" + [r, g, b].map((v) =>
    Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");

function parsePaths(text) {
  const toks = text
    .replace(/\((?:\\.|[^\\)])*\)/g, " ")
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/).filter(Boolean);

  const shapes = [];
  let ctm = [1, 0, 0, 1, 0, 0];
  const stack = [];
  let fill = "#000000";
  let d = "", cur = [0, 0], start = [0, 0];
  const nums = [];
  const P = (x, y) => {
    const X = ctm[0] * x + ctm[2] * y + ctm[4];
    const Y = ctm[1] * x + ctm[3] * y + ctm[5];
    return `${X.toFixed(2)} ${Y.toFixed(2)}`;
  };

  for (const t of toks) {
    if (/^[-+.\d]/.test(t) && !Number.isNaN(Number(t))) { nums.push(Number(t)); continue; }
    switch (t) {
      case "q": stack.push(ctm.slice()); break;
      case "Q": ctm = stack.pop() ?? ctm; break;
      case "cm": if (nums.length >= 6) ctm = mul(nums.slice(-6), ctm); break;
      case "m": if (nums.length >= 2) { const [x, y] = nums.slice(-2); d += `M${P(x, y)}`; cur = [x, y]; start = [x, y]; } break;
      case "l": if (nums.length >= 2) { const [x, y] = nums.slice(-2); d += `L${P(x, y)}`; cur = [x, y]; } break;
      case "c": if (nums.length >= 6) { const [a, b, c2, e, f, g] = nums.slice(-6); d += `C${P(a, b)} ${P(c2, e)} ${P(f, g)}`; cur = [f, g]; } break;
      case "v": if (nums.length >= 4) { const [c2, e, f, g] = nums.slice(-4); d += `C${P(cur[0], cur[1])} ${P(c2, e)} ${P(f, g)}`; cur = [f, g]; } break;
      case "y": if (nums.length >= 4) { const [a, b, f, g] = nums.slice(-4); d += `C${P(a, b)} ${P(f, g)} ${P(f, g)}`; cur = [f, g]; } break;
      case "h": d += "Z"; cur = start.slice(); break;
      case "re": if (nums.length >= 4) {
        const [x, y, w, h] = nums.slice(-4);
        d += `M${P(x, y)}L${P(x + w, y)}L${P(x + w, y + h)}L${P(x, y + h)}Z`;
        cur = [x, y]; start = [x, y];
      } break;
      case "g": if (nums.length) { const v = nums.at(-1); fill = hex(v, v, v); } break;
      case "rg": if (nums.length >= 3) { const [r, gg, b] = nums.slice(-3); fill = hex(r, gg, b); } break;
      case "k": if (nums.length >= 4) {
        const [c2, mm, yy, kk] = nums.slice(-4);
        fill = hex((1 - c2) * (1 - kk), (1 - mm) * (1 - kk), (1 - yy) * (1 - kk));
      } break;
      case "f": case "F": case "f*": case "B": case "B*": case "b": case "b*":
        if (d) shapes.push({ d, fill, rule: t.includes("*") ? "evenodd" : "nonzero" });
        d = ""; break;
      case "S": case "s": case "n": d = ""; break;
    }
    if (!/^[-+.\d]/.test(t)) nums.length = 0;
  }
  return shapes;
}

const bboxOf = (d) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, pts = 0;
  for (const m of d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)) {
    const x = +m[1], y = +m[2];
    if (x < x0) x0 = x; if (x > x1) x1 = x;
    if (y < y0) y0 = y; if (y > y1) y1 = y;
    pts++;
  }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, pts };
};

/** Near-white / near-black page furniture, and full-canvas background rects. */
const isFurniture = (fill, bbox) => {
  const v = fill.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  return (mx - mn < 26 && (mx > 200 || mx < 40)) || bbox.pts <= 6;
};

/** Re-map a path into a 0..100 box, flipping PDF's y-up into SVG's y-down. */
function normalise(d, bbox, precision) {
  const scale = 100 / Math.max(bbox.w, bbox.h);
  const ox = (100 - bbox.w * scale) / 2;
  const oy = (100 - bbox.h * scale) / 2;
  return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, xs, ys) => {
    const x = (+xs - bbox.x0) * scale + ox;
    const y = (bbox.y1 - +ys) * scale + oy;
    return `${+x.toFixed(precision)} ${+y.toFixed(precision)}`;
  });
}

/* ------------------------------- run -------------------------------- */

mkdirSync(PUB, { recursive: true });

const parts = new Map();
for (const { num, text } of contentStreams()) {
  const shapes = parsePaths(text);
  shapes.forEach((sh, i) => {
    const bbox = bboxOf(sh.d);
    if (!Number.isFinite(bbox.x0) || bbox.w <= 1 || bbox.h <= 1) return;
    if (isFurniture(sh.fill, bbox)) return;
    parts.set(`obj-${num}-p${i + 1}`, { ...sh, bbox });
  });
}

console.log(`${parts.size} candidate shapes found in the PDF\n`);

const inlined = {};
for (const [name, cfg] of Object.entries(CHOSEN)) {
  const part = parts.get(cfg.src);
  if (!part) { console.log(`  ! ${name}: ${cfg.src} not found`); continue; }

  // Heavier shapes get coarser coordinates; at the sizes these render, one
  // decimal place on a 0..100 box is well under a pixel.
  const precision = part.bbox.pts > 5000 ? 1 : 2;
  const d = normalise(part.d, part.bbox, precision);

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
    `<path d="${d}" fill="${part.fill}"/></svg>`;

  if (cfg.raster) {
    const info = await sharp(Buffer.from(svg), { density: 300 })
      .resize(cfg.raster, cfg.raster, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .webp({ quality: 90, alphaQuality: 90, effort: 6 })
      .toFile(`${PUB}/${name}.webp`);
    console.log(`  public/doodles/${name}.webp  ${cfg.raster}px  ${(info.size / 1024).toFixed(1)}kB  <- ${cfg.src}`);
  } else if (cfg.file) {
    writeFileSync(`${PUB}/${name}.svg`, svg);
    console.log(`  public/doodles/${name}.svg  ${(svg.length / 1024).toFixed(1)}kB  <- ${cfg.src}`);
  } else {
    inlined[name] = { d, fill: part.fill };
    console.log(`  inline ${name}  ${(d.length / 1024).toFixed(1)}kB  <- ${cfg.src}`);
  }
}

writeFileSync(INLINE_OUT, JSON.stringify(inlined, null, 1));
console.log(`\ninline path data -> ${INLINE_OUT} (consumed by components/brand/starburst.tsx)`);

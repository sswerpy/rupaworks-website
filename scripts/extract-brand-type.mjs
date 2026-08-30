/**
 * Converts the RupaWorks wordmark and tagline to SVG outlines, using the real
 * brand typefaces embedded in `rupaworks assets/RW assets.pdf`.
 *
 *   node scripts/extract-brand-type.mjs
 *
 * The wordmark is Cocomat Pro Bold and the tagline is WC Mano Negra Bta Bold —
 * both commercial licences, so neither can ship as a webfont. They are instead
 * converted to paths, which is what a designer means by "convert to outlines":
 * the font program stays on this machine, and what ships is artwork of
 * RupaWorks' own lockup.
 *
 * This is why only these two strings get the real typefaces. Section headings
 * stay in Baloo 2: the embedded subsets contain only the glyphs the PDF used
 * (no g, i, h or d), so they *cannot* render arbitrary headings — and headings
 * need to stay live text for search and screen readers regardless.
 *
 * The wordmark's outlines also give the orange counters for free. A counter is
 * a real inner contour of the glyph, so filling those contours separately is
 * exact — no per-letter disc tuning, unlike the Baloo 2 headings which still
 * approximate it in components/brand/counter-text.tsx.
 *
 * Output:
 *   components/brand/wordmark-paths.ts — wordmark outline + counters, inlined
 *                              by the Logo component (small, and it is LCP
 *                              content, so it should not cost a request)
 *   public/brand/tagline.svg — the tagline, ~29kB of path data and therefore
 *                              served as a file rather than inlined
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import zlib from "node:zlib";

const PDF = "rupaworks assets/RW assets.pdf";
const OUT = "components/brand/wordmark-paths.ts";

/** Which embedded subset holds which string. */
const JOBS = {
  wordmark: { fontObj: 382, text: "upaWorks", counters: true },
  tagline: { fontObj: 381, text: "inspiring creative youth." },
};

const buf = readFileSync(PDF);
const lat = buf.toString("latin1");

function streamOf(objNum) {
  const re = new RegExp(
    `(?:^|[^0-9])${objNum}\\s+0\\s+obj\\s*<<([\\s\\S]*?)>>\\s*stream\\r?\\n`,
    "g",
  );
  const m = re.exec(lat);
  if (!m) return null;
  const start = m.index + m[0].length;
  const end = lat.indexOf("endstream", start);
  let raw = buf.subarray(start, end);
  while (raw.length && (raw.at(-1) === 0x0a || raw.at(-1) === 0x0d))
    raw = raw.subarray(0, -1);
  try { return zlib.inflateSync(raw); }
  catch { try { return zlib.inflateRawSync(raw); } catch { return null; } }
}

/* --------------------------- TrueType reader --------------------------- */

function openFont(b) {
  const tables = {};
  const n = b.readUInt16BE(4);
  for (let i = 0; i < n; i++) {
    const o = 12 + i * 16;
    tables[b.toString("latin1", o, o + 4).trim()] = {
      off: b.readUInt32BE(o + 8),
      len: b.readUInt32BE(o + 12),
    };
  }
  const head = tables.head.off;
  const unitsPerEm = b.readUInt16BE(head + 18);
  const indexToLocFormat = b.readInt16BE(head + 50);
  const numGlyphs = b.readUInt16BE(tables.maxp.off + 4);
  const numHMetrics = b.readUInt16BE(tables.hhea.off + 34);

  const loca = (i) =>
    indexToLocFormat
      ? b.readUInt32BE(tables.loca.off + i * 4)
      : b.readUInt16BE(tables.loca.off + i * 2) * 2;

  const advance = (gid) => {
    const i = Math.min(gid, numHMetrics - 1);
    return b.readUInt16BE(tables.hmtx.off + i * 4);
  };

  // cmap format 4 is all these subsets use
  const cmap = {};
  {
    const off = tables.cmap.off;
    const n2 = b.readUInt16BE(off + 2);
    let sub = null;
    for (let i = 0; i < n2; i++) {
      const p = off + 4 + i * 8;
      const s = off + b.readUInt32BE(p + 4);
      if (b.readUInt16BE(s) === 4) sub = s;
    }
    const segX2 = b.readUInt16BE(sub + 6);
    const seg = segX2 / 2;
    const endO = sub + 14, startO = endO + segX2 + 2;
    const deltaO = startO + segX2, rangeO = deltaO + segX2;
    for (let s = 0; s < seg; s++) {
      const end = b.readUInt16BE(endO + s * 2);
      const start = b.readUInt16BE(startO + s * 2);
      const delta = b.readInt16BE(deltaO + s * 2);
      const ro = b.readUInt16BE(rangeO + s * 2);
      for (let c = start; c <= end && c !== 0xffff; c++) {
        let g;
        if (ro === 0) g = (c + delta) & 0xffff;
        else {
          const gi = rangeO + s * 2 + ro + (c - start) * 2;
          g = b.readUInt16BE(gi);
          if (g) g = (g + delta) & 0xffff;
        }
        if (g) cmap[c] = g;
      }
    }
  }

  /** Contours of a simple glyph, in font units (y up). */
  function contours(gid) {
    const start = tables.glyf.off + loca(gid);
    const end = tables.glyf.off + loca(gid + 1);
    if (end <= start) return [];
    const nContours = b.readInt16BE(start);
    if (nContours < 0) return []; // composite; none of these strings need one

    let p = start + 10;
    const endPts = [];
    for (let i = 0; i < nContours; i++) { endPts.push(b.readUInt16BE(p)); p += 2; }
    const nPts = endPts[endPts.length - 1] + 1;
    p += 2 + b.readUInt16BE(p); // skip instructions

    const flags = [];
    while (flags.length < nPts) {
      const f = b.readUInt8(p++);
      flags.push(f);
      if (f & 8) { let r = b.readUInt8(p++); while (r--) flags.push(f); }
    }

    const xs = [], ys = [];
    let v = 0;
    for (let i = 0; i < nPts; i++) {
      const f = flags[i];
      if (f & 2) { const d = b.readUInt8(p++); v += (f & 16) ? d : -d; }
      else if (!(f & 16)) { v += b.readInt16BE(p); p += 2; }
      xs.push(v);
    }
    v = 0;
    for (let i = 0; i < nPts; i++) {
      const f = flags[i];
      if (f & 4) { const d = b.readUInt8(p++); v += (f & 32) ? d : -d; }
      else if (!(f & 32)) { v += b.readInt16BE(p); p += 2; }
      ys.push(v);
    }

    const out = [];
    let s = 0;
    for (const e of endPts) {
      const pts = [];
      for (let i = s; i <= e; i++)
        pts.push({ x: xs[i], y: ys[i], on: !!(flags[i] & 1) });
      out.push(pts);
      s = e + 1;
    }
    return out;
  }

  return { unitsPerEm, numGlyphs, cmap, advance, contours };
}

/** One TrueType contour -> SVG path data, applying a transform. */
function contourToPath(pts, tx) {
  if (!pts.length) return "";
  const P = (pt) => { const [x, y] = tx(pt.x, pt.y); return `${+x.toFixed(1)} ${+y.toFixed(1)}`; };
  const mid = (a, b2) => ({ x: (a.x + b2.x) / 2, y: (a.y + b2.y) / 2, on: true });

  // Start on an on-curve point; synthesise one if the contour begins off-curve.
  let startIdx = pts.findIndex((p) => p.on);
  let list;
  if (startIdx < 0) {
    list = [mid(pts[0], pts[pts.length - 1]), ...pts];
    startIdx = 0;
  } else {
    list = [...pts.slice(startIdx), ...pts.slice(0, startIdx)];
  }

  let d = `M${P(list[0])}`;
  let i = 1;
  while (i <= list.length) {
    const cur = list[i % list.length];
    if (cur.on) { d += `L${P(cur)}`; i++; continue; }
    const next = list[(i + 1) % list.length];
    const endPt = next.on ? next : mid(cur, next);
    d += `Q${P(cur)} ${P(endPt)}`;
    i += next.on ? 2 : 1;
  }
  return d + "Z";
}

const signedArea = (pts) => {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length];
    a += p.x * q.y - q.x * p.y;
  }
  return a / 2;
};

const bboxOf = (pts) => ({
  x0: Math.min(...pts.map(p => p.x)), x1: Math.max(...pts.map(p => p.x)),
  y0: Math.min(...pts.map(p => p.y)), y1: Math.max(...pts.map(p => p.y)),
});
const inside = (a, b) => a.x0 >= b.x0 && a.x1 <= b.x1 && a.y0 >= b.y0 && a.y1 <= b.y1;

/* ------------------------------- build -------------------------------- */

const result = {};

for (const [name, job] of Object.entries(JOBS)) {
  const data = streamOf(job.fontObj);
  if (!data) { console.log(`! ${name}: could not extract font obj ${job.fontObj}`); continue; }
  const font = openFont(data);

  // Lay the string out on a 1000-unit em, y flipped into SVG space.
  const S = 1000 / font.unitsPerEm;
  let penX = 0;
  const outer = [];
  const inner = [];
  let minY = Infinity, maxY = -Infinity, maxX = 0;

  for (const ch of job.text) {
    const gid = font.cmap[ch.codePointAt(0)];
    if (gid === undefined) { console.log(`! ${name}: no glyph for ${JSON.stringify(ch)}`); continue; }
    const cs = font.contours(gid);
    const boxes = cs.map(bboxOf);

    cs.forEach((pts, i) => {
      // A contour nested inside another one of the same glyph is a counter.
      const isCounter = boxes.some((b, j) => j !== i && inside(boxes[i], b) &&
        Math.abs(signedArea(cs[j])) > Math.abs(signedArea(pts)));
      const tx = (x, y) => [(penX + x) * S, -y * S];
      (isCounter ? inner : outer).push(contourToPath(pts, tx));
      for (const p of pts) {
        const [X, Y] = tx(p.x, p.y);
        if (Y < minY) minY = Y; if (Y > maxY) maxY = Y;
        if (X > maxX) maxX = X;
      }
    });
    penX += font.advance(gid);
  }

  const pad = 4;
  const vb = [-pad, minY - pad, maxX + pad * 2, maxY - minY + pad * 2].map(v => +v.toFixed(1));
  result[name] = {
    text: job.text,
    viewBox: vb.join(" "),
    outer: outer.join(""),
    ...(job.counters ? { counters: inner.join("") } : {}),
  };
  console.log(
    `  ${name}  "${job.text}"  viewBox="${vb.join(" ")}"  ` +
    `${(outer.join("").length / 1024).toFixed(1)}kB outline` +
    (job.counters ? ` + ${(inner.join("").length / 1024).toFixed(1)}kB counters` : ""),
  );
}

// The tagline is ~29kB of path data, so it ships as a file rather than inline.
mkdirSync("public/brand", { recursive: true });
const tag = result.tagline;
const tagSvg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${tag.viewBox}">` +
  `<path d="${tag.outer}" fill="#f5763e"/></svg>`;
writeFileSync("public/brand/tagline.svg", tagSvg);
console.log(`-> public/brand/tagline.svg  ${(tagSvg.length / 1024).toFixed(1)}kB`);

const w = result.wordmark;
const vb = w.viewBox.split(" ").map(Number);
const tvb = tag.viewBox.split(" ").map(Number);

const ts = [
  "/**",
  " * GENERATED by scripts/extract-brand-type.mjs " + "\u2014" + " do not edit by hand.",
  " *",
  ' * The "upaWorks" wordmark converted to outlines from the Cocomat Pro Bold',
  " * subset embedded in the asset PDF. `counters` are the glyphs' real inner",
  " * contours, so filling them orange is exact rather than approximated.",
  " *",
  " * Units are a 1000-per-em grid with the baseline at y=0, so the artwork can",
  " * be sized in `em` against whatever font-size the lockup is given.",
  " */",
  "export const wordmark = {",
  "  text: " + JSON.stringify(w.text) + ",",
  "  viewBox: " + JSON.stringify(w.viewBox) + ",",
  "  /** viewBox height expressed in em, for sizing against font-size */",
  "  emHeight: " + (vb[3] / 1000).toFixed(4) + ",",
  "  /** viewBox width expressed in em */",
  "  emWidth: " + (vb[2] / 1000).toFixed(4) + ",",
  "  outer: " + JSON.stringify(w.outer) + ",",
  "  counters: " + JSON.stringify(w.counters) + ",",
  "} as const;",
  "",
  "/** Tagline lives in public/brand/tagline.svg, too much path data to inline. */",
  "export const tagline = {",
  "  text: " + JSON.stringify(tag.text) + ",",
  '  src: "/brand/tagline.svg",',
  "  aspect: " + (tvb[2] / tvb[3]).toFixed(4) + ",",
  "} as const;",
  "",
].join("\n");

writeFileSync(OUT, ts);
console.log(`-> ${OUT}`);

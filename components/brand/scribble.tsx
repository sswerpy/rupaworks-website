/**
 * Rough painted brush marks from the real RupaWorks artwork, and the
 * hand-drawn scroll-cue arrow. Each is ~6–10kB of path data, so they are
 * served from `public/doodles/` and drawn as a CSS background rather than
 * inlined — there is no <img> to announce and no layout shift.
 *
 * Brand lime is baked into the files, so tint them with `opacity-*`, not
 * `text-*`. The shapes are square; give them a square box.
 */

const MARKS = {
  "star-a": "/doodles/brush-star-a.svg",
  "star-b": "/doodles/brush-star-b.svg",
  blob: "/doodles/brush-blob.svg",
} as const;

export type BrushMark = keyof typeof MARKS;

export function BrushStar({
  mark = "star-a",
  className = "",
}: {
  mark?: BrushMark;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`bg-contain bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${MARKS[mark]})` }}
    />
  );
}

/**
 * The big painterly star-burst from asset page 1. Rasterised rather than
 * inlined: it is ~46,500 bezier points (437kB as SVG) and reads as a texture,
 * so a 900px webp at 86kB is indistinguishable and a twentieth of the weight.
 */
export function BrushBurst({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-contain bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: "url(/doodles/brush-burst.webp)" }}
    />
  );
}

/** Hand-drawn down arrow from the original scroll cue. */
export function ArrowDoodle({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-contain bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: "url(/doodles/arrow-down.svg)" }}
    />
  );
}

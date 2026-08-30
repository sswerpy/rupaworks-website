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

/**
 * Loose ballpoint scribble tangles, taken from the real RupaWorks artwork in
 * `rupaworks assets/RW assets.pdf`.
 *
 * Each tangle is ~1,750 bezier points, so they live in `public/doodles/` rather
 * than being inlined — 60kB of path data has no business in the JS bundle for
 * pure decoration. They are drawn as a CSS background so there is no <img> to
 * announce, no request waterfall in the markup, and no layout shift; brand blue
 * is baked into the file, so tint them with an `opacity-*` class rather than
 * `text-*`.
 *
 * The source shapes are square, so give them a square-ish box.
 */

const TANGLES = {
  1: "/doodles/scribble-1.svg",
  2: "/doodles/scribble-2.svg",
  3: "/doodles/scribble-3.svg",
} as const;

export function ScribbleTangle({
  variant = 1,
  className = "",
}: {
  variant?: keyof typeof TANGLES;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`bg-contain bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${TANGLES[variant]})` }}
    />
  );
}

/**
 * The rough lime brush asterisk — heavier and more painterly than the vector
 * starburst, used where the reference has a big hand-painted mark.
 */
export function BrushStar({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-contain bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: "url(/doodles/brush-star.svg)" }}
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

import { Fragment } from "react";

/**
 * The RupaWorks signature: letters with an enclosed counter — o, e, p, a, g,
 * b, d, q — get that counter filled with brand orange against otherwise lime
 * type. It appears on the wordmark and on every section heading in the Canva
 * original ("RupaWorks", "past events", "our team").
 *
 * Each disc is painted *behind* its letter, so the glyph itself masks it and
 * only the enclosed counter shows through — the letter reads as filled with
 * orange rather than as having a circle stuck on top of it. That means a disc
 * can be drawn larger than the counter and still look exact: the lime glyph
 * covers the overspill, as long as the disc stays inside the letter's outer
 * silhouette. (`isolate` keeps the negative z-index inside the letter instead
 * of dropping it behind the page.)
 *
 * The original is set in Cocomat Pro with the discs drawn by hand. Here the
 * type is Baloo 2, so each disc is placed per letter:
 *
 *   cy      the counter's centre, measured up from the baseline
 *   r       its radius — oversized to fill the counter completely, but kept
 *           inside the glyph's outer edge so no orange escapes around it
 *   ry      an optional separate vertical radius, making the fill an ellipse.
 *           The `e` needs this: its counter is much wider than it is tall, so
 *           a circle either fails to reach the sides or spills under the
 *           crossbar and out through the open aperture below. The reference
 *           renders it as a dome, which is what an ellipse clipped by the
 *           crossbar produces.
 *   dx      a nudge for letters whose bowl sits off the glyph's centre; the
 *           stem of a p or b pushes its bowl sideways
 *
 * All in `em`, so the discs scale with the type at every breakpoint.
 *
 * Each letter is wrapped with `line-height: 1` so its box is exactly one em
 * tall and the baseline sits a known distance up from the bottom — otherwise
 * `bottom` would be measured from the descender of whatever line-height the
 * heading happened to use, and the discs would drift.
 *
 * Only used on display headings and the wordmark. Card titles and member names
 * are plain lime in the reference; peppering those with discs would turn a
 * signature into a tic.
 */

/** Baloo 2's descent, as a fraction of the em box. */
const DESCENT = 0.2;

const COUNTERS: Record<
  string,
  { cy: number; r: number; ry?: number; dx: number }
> = {
  o: { cy: 0.25, r: 0.185, dx: 0 },
  // Wide and shallow, and sitting on the crossbar: everything below the bar is
  // open to the aperture, so the fill must not reach down past it.
  e: { cy: 0.385, r: 0.16, ry: 0.09, dx: 0.005 },
  a: { cy: 0.185, r: 0.15, dx: -0.015 },
  p: { cy: 0.25, r: 0.175, dx: 0.02 },
  g: { cy: 0.25, r: 0.16, dx: 0 },
  b: { cy: 0.25, r: 0.175, dx: 0.02 },
  d: { cy: 0.25, r: 0.175, dx: -0.02 },
  q: { cy: 0.25, r: 0.175, dx: -0.02 },
};

export function CounterText({
  children,
  className = "",
  "aria-hidden": ariaHidden,
}: {
  children: string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  return (
    <span className={className} aria-hidden={ariaHidden}>
      {[...children].map((char, i) => {
        const spec = COUNTERS[char];
        if (!spec) return <Fragment key={i}>{char}</Fragment>;
        return (
          <span key={i} className="relative isolate inline-block leading-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -z-10 rounded-[50%] bg-orange"
              style={{
                width: `${spec.r * 2}em`,
                height: `${(spec.ry ?? spec.r) * 2}em`,
                bottom: `${DESCENT + spec.cy - (spec.ry ?? spec.r)}em`,
                left: `calc(50% + ${spec.dx}em)`,
                transform: "translateX(-50%)",
              }}
            />
            {char}
          </span>
        );
      })}
    </span>
  );
}

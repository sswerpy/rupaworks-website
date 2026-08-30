import { Fragment } from "react";

/**
 * The RupaWorks signature: letters with an enclosed counter — o, e, p, a, g,
 * b, d, q — get that counter filled with brand orange against otherwise lime
 * type. It appears on the wordmark and on every section heading in the Canva
 * original ("RupaWorks", "past events", "our team").
 *
 * The original is set in Cocomat Pro with the discs drawn by hand. Here the
 * type is Baloo 2, so each disc is placed per letter:
 *
 *   cy  the counter's centre, measured up from the baseline
 *   r   its radius — sized to nearly fill the counter, as in the reference
 *   dx  a nudge for letters whose bowl sits off the glyph's centre; the stem
 *       of a p or b pushes its bowl sideways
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

const COUNTERS: Record<string, { cy: number; r: number; dx: number }> = {
  o: { cy: 0.25, r: 0.15, dx: 0 },
  e: { cy: 0.29, r: 0.115, dx: 0.005 },
  a: { cy: 0.19, r: 0.13, dx: -0.015 },
  p: { cy: 0.25, r: 0.145, dx: 0.02 },
  g: { cy: 0.25, r: 0.135, dx: 0 },
  b: { cy: 0.25, r: 0.145, dx: 0.02 },
  d: { cy: 0.25, r: 0.145, dx: -0.02 },
  q: { cy: 0.25, r: 0.145, dx: -0.02 },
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
          <span key={i} className="relative inline-block leading-none">
            {char}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full bg-orange"
              style={{
                width: `${spec.r * 2}em`,
                height: `${spec.r * 2}em`,
                bottom: `${DESCENT + spec.cy - spec.r}em`,
                left: `calc(50% + ${spec.dx}em)`,
                transform: "translateX(-50%)",
              }}
            />
          </span>
        );
      })}
    </span>
  );
}

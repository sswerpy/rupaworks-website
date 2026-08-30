"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Fixed scroll-progress bar (ANIMATION-SPEC §3), drawn with the real brush
 * strip from `rupaworks assets/progress bar/` — see `.progress-brush` in
 * globals.css for how the artwork is tiled and coloured.
 *
 * The bar is *cropped* open as you scroll, not stretched: the brush texture
 * has to hold its true size, or the strokes would fatten as the bar grows and
 * the whole thing would read as a rubber band instead of a torn strip.
 *
 * Getting that with transforms only (the house rule — never animate `width`,
 * it forces layout on every scroll frame) takes two nested elements:
 *
 *   - the outer element is the window. `scaleX(p)` from the left edge, with
 *     `overflow-hidden`, so it opens rightwards as progress goes 0 -> 1.
 *   - the inner element carries the texture and is counter-scaled by `1 / p`,
 *     which exactly undoes the parent. Net scale on the artwork is 1, so the
 *     tiles stay a fixed width on screen and scrolling only ever reveals more
 *     of them.
 *
 * `p` is clamped before the reciprocal — at the very top of the page the
 * window is a couple of pixels wide, so an unbounded 1/p would blow the inner
 * element up for no visible gain.
 */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Visible under reduced motion — a progress bar isn't disorienting — but
  // without the spring easing.
  const progress = reduce ? scrollYProgress : smoothed;
  const counterScale = useTransform(progress, (p) => 1 / Math.max(p, 0.04));

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: progress }}
      className="fixed inset-x-0 top-0 z-50 h-2 origin-left overflow-hidden md:h-2.5"
    >
      <motion.div
        style={{ scaleX: counterScale }}
        className="progress-brush h-full w-full origin-left"
      />
    </motion.div>
  );
}

"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

/**
 * Thin fixed scroll-progress bar (ANIMATION-SPEC §3). Cheap: a single
 * scaleX transform driven by useScroll. Stays visible under reduced motion —
 * it isn't disorienting — but skips the spring smoothing.
 */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduce ? scrollYProgress : scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-lime"
    />
  );
}

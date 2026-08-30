"use client";

import { motion, useReducedMotion } from "framer-motion";
import { impactStats } from "@/lib/content";
import { Starburst } from "@/components/brand/starburst";

/**
 * Impact figures under the hero.
 *
 * Values live in `impactStats` in lib/content.ts. The workshop and partner
 * counts are derived from the event data so they cannot drift; the reach,
 * event and vision figures are supplied by RupaWorks.
 *
 * No count-up animation: docs/ANIMATION-SPEC.md rules out animated numeric
 * counters. The hover treatment is transform and opacity only, and is skipped
 * entirely under reduced motion.
 */
export function ImpactStats() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Our impact so far"
      className="px-5 py-10 sm:px-6 sm:py-12"
    >
      <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-5">
        {impactStats.map((stat) => (
          <li key={stat.label} className="last:odd:col-span-2 lg:last:odd:col-span-1">
            <motion.div
              whileHover={reduce ? undefined : { y: -6 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="group relative h-full overflow-hidden rounded-2xl border border-cream/10 bg-navy-800/60 px-3 py-6 text-center transition-colors duration-300 hover:border-lime/40 sm:px-4 sm:py-7"
            >
              <Starburst
                variant="b"
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 size-16 text-lime/0 transition-colors duration-300 group-hover:text-lime/15"
              />
              <p className="relative font-display text-2xl leading-none text-lime transition-transform duration-300 group-hover:scale-105 sm:text-3xl md:text-4xl">
                {stat.value}
              </p>
              <p className="relative mt-2 text-[0.7rem] uppercase tracking-wide text-cream/60 transition-colors duration-300 group-hover:text-cream/85 sm:text-xs">
                {stat.label}
              </p>
            </motion.div>
          </li>
        ))}
      </ul>
    </section>
  );
}

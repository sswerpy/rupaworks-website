"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { hero } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Starburst } from "@/components/brand/starburst";
import {
  ScribbleTangle,
  BrushStar,
  ArrowDoodle,
} from "@/components/brand/scribble";

/**
 * Landing hero: full-bleed workshop photo, logo lockup, tagline, scroll cue.
 *
 * Motion is the two-layer parallax from docs/ANIMATION-SPEC.md §1 — a slow
 * background scribble layer and a faster foreground starburst layer, both
 * translateY only. Two layers, not four; no WebGL.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const slow = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fast = useTransform(scrollYProgress, [0, 1], ["0%", "-32%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pt-24 pb-16"
    >
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Scrim: the tagline and scroll cue sit on top of this, so it has to
          carry the contrast, not just the mood. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/55 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy/65 via-navy/30 to-navy"
      />

      {/* Parallax layer 1 — background, slow */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: slow }}
        className="pointer-events-none absolute inset-0"
      >
        <ScribbleTangle
          variant={1}
          className="absolute -left-24 -top-16 size-[28rem] opacity-40"
        />
        <ScribbleTangle
          variant={2}
          className="absolute -right-28 top-1/4 size-[32rem] opacity-30"
        />
        <ScribbleTangle
          variant={3}
          className="absolute -bottom-24 left-1/3 size-[26rem] opacity-25"
        />
      </motion.div>

      {/* Parallax layer 2 — foreground accents, faster and opposed */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: fast }}
        className="pointer-events-none absolute inset-0"
      >
        {/* Matches the reference layout: a big lime burst either side, with the
            small scratchy brush mark tucked into the lower left. */}
        <Starburst className="absolute -left-10 top-[38%] size-64 text-lime/90 sm:size-80" />
        <Starburst className="absolute right-[6%] top-[18%] size-20 text-lime/80" />
        <Starburst className="absolute right-[14%] bottom-[16%] size-28 text-lime/70" />
        <BrushStar className="absolute bottom-[14%] left-[12%] size-24 opacity-80" />
      </motion.div>

      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-8 text-center">
        <Logo size="xl" priority />

        <p className="font-display text-2xl text-orange sm:text-3xl">
          {hero.tagline}
        </p>

        <Link
          href="/events"
          className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-cream/25 bg-navy/40 px-5 py-3 text-sm text-cream/90 backdrop-blur transition-colors hover:border-lime hover:text-lime focus-visible:border-lime"
        >
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-cream/10"
          >
            <ArrowDoodle className="size-7 motion-safe:animate-bounce" />
          </span>
          {hero.scrollCue}
        </Link>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { hero } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Starburst } from "@/components/brand/starburst";
import { ScribbleLoop, ScribbleWave } from "@/components/brand/scribble";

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
        className="absolute inset-0 bg-navy/80 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/40 to-navy"
      />

      {/* Parallax layer 1 — background, slow */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: slow }}
        className="pointer-events-none absolute inset-0"
      >
        <ScribbleWave className="absolute inset-x-0 top-10 h-24 w-full text-sky/40" />
        <ScribbleLoop className="absolute -left-16 top-1/3 w-72 text-sky/25" />
        <ScribbleLoop className="absolute -right-20 bottom-10 w-80 rotate-45 text-sky/20" />
      </motion.div>

      {/* Parallax layer 2 — foreground accents, faster and opposed */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: fast }}
        className="pointer-events-none absolute inset-0"
      >
        <Starburst className="absolute left-[6%] top-1/2 size-28 text-lime/80" />
        <Starburst className="absolute right-[8%] top-[22%] size-16 text-lime/70" />
        <Starburst className="absolute right-[14%] bottom-[16%] size-24 text-lime/60" />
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
            className="grid size-8 place-items-center rounded-full bg-cream/10"
          >
            <ArrowDown className="size-4 motion-safe:animate-bounce" />
          </span>
          {hero.scrollCue}
        </Link>
      </div>
    </section>
  );
}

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
import { tagline } from "@/components/brand/wordmark-paths";
import { Logo } from "@/components/brand/logo";
import { Starburst, StarburstTrio } from "@/components/brand/starburst";
import { BrushStar, BrushBurst, ArrowDoodle } from "@/components/brand/scribble";

/**
 * Landing hero, laid out to match `reference/01-hero/hero-section.png`: the
 * lockup (mark, wordmark, flower trio, tagline, scroll cue) sits as one
 * left-aligned block, centred as a whole in the frame — not each row
 * individually centred, which is what the previous version did. The big
 * painterly burst (asset page 1) bleeds off the top-left corner and a clean
 * spiky star (asset page 3) off the bottom-right, two small stars sit
 * upper-right, and a small brush "X" (asset page 2) sits lower-left,
 * matching the reference's five-mark scatter.
 *
 * On top of that base scatter, a faint second copy of the page-1 burst and a
 * second rough brush star from page 2 bleed off the top-right and lower-left
 * respectively — the same page-1/page-2 vocabulary `PageShell` uses on every
 * other route, brought into the hero too, kept low-opacity so they read as
 * texture rather than competing with the primary marks.
 *
 * The reference also has blue scribble tangles across the top — deliberately
 * not reproduced (see docs/REFERENCE-ASSETS.md for why: they were the first
 * thing cut from this hero, precisely because they cluttered it).
 *
 * Motion is the two-layer parallax from docs/ANIMATION-SPEC.md §1 — a slower
 * background layer (the two big stars) and a faster foreground layer (the
 * three small accents), both translateY only.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const slow = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const fast = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-24 sm:px-6"
    >
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Scrim: the tagline and scroll cue sit on top of this, so it carries
          the contrast, not just the mood. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/55 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy/65 via-navy/30 to-navy"
      />

      {/* Parallax layer 1 — background: the two big corner stars */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: slow }}
        className="pointer-events-none absolute inset-0"
      >
        <BrushBurst className="absolute -left-24 top-[9%] size-56 -translate-x-[15%] opacity-90 sm:-left-28 sm:size-72 md:-left-32 md:top-[10%] md:size-96 lg:-left-40 lg:size-[30rem]" />
        <Starburst
          variant="a"
          className="absolute -right-24 bottom-[-8%] size-52 text-lime/90 sm:-right-28 sm:size-72 md:-right-32 md:size-96 lg:-right-40 lg:size-[28rem]"
        />
        <BrushBurst className="absolute -right-16 -top-10 size-44 opacity-15 sm:-right-14 sm:-top-12 sm:size-60 md:size-72 lg:-right-10 lg:size-80" />
      </motion.div>

      {/* Parallax layer 2 — foreground: two small stars + the brush X */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: fast }}
        className="pointer-events-none absolute inset-0"
      >
        <Starburst
          variant="b"
          className="absolute right-[12%] top-[24%] size-10 text-lime/85 sm:size-14 lg:size-16"
        />
        <Starburst
          variant="b"
          className="absolute right-[9%] top-[38%] size-12 text-lime/85 sm:size-16 lg:size-20"
        />
        <BrushStar
          mark="star-a"
          className="absolute bottom-[16%] left-[9%] size-12 opacity-85 sm:size-16 lg:size-20"
        />
        <BrushStar
          mark="star-b"
          className="absolute bottom-[6%] left-[24%] size-8 opacity-45 sm:size-10 lg:size-12"
        />
      </motion.div>

      {/* The lockup: one left-aligned block, centred as a whole — matching
          the reference, where every row shares the mark's left edge rather
          than each being individually centred. */}
      <div className="relative mx-auto flex w-fit max-w-full flex-col items-start gap-3 text-left sm:gap-4">
        <Logo size="hero" priority />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8">
          <StarburstTrio />

          {/* The tagline is set in WC Mano Negra Bta Bold, another
              commercial licence, so it ships as outlines rather than a
              webfont — see components/brand/wordmark-paths.ts. */}
          <div
            role="img"
            aria-label={tagline.text}
            className="w-[9.5rem] bg-contain bg-left bg-no-repeat sm:w-[14rem] md:w-[18rem] lg:w-[22rem]"
            style={{
              backgroundImage: `url(${tagline.src})`,
              aspectRatio: String(tagline.aspect),
            }}
          />
        </div>

        <Link
          href="/events"
          className="mt-3 inline-flex max-w-full items-center gap-3 text-cream/90 transition-colors hover:text-lime sm:mt-4"
        >
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-cream/15 backdrop-blur sm:size-12"
          >
            <ArrowDoodle className="size-6 motion-safe:animate-bounce sm:size-7" />
          </span>
          <span className="text-left text-sm leading-snug sm:text-base">
            {hero.scrollCue}
          </span>
        </Link>
      </div>
    </section>
  );
}

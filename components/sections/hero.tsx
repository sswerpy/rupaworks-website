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
import { Starburst } from "@/components/brand/starburst";
import { BrushStar, BrushBurst, ArrowDoodle } from "@/components/brand/scribble";

/**
 * Landing hero: full-bleed workshop photo, logo lockup, tagline, scroll cue,
 * and a scatter of the real brand marks.
 *
 * Motion is the two-layer parallax from docs/ANIMATION-SPEC.md §1 — a slower
 * background layer and a faster foreground layer, both translateY only. Two
 * layers, not four; no WebGL.
 *
 * The marks are placed to stay clear of the centred lockup at every width. On
 * phones the wordmark occupies nearly the full column, so the scatter thins out
 * to four small marks pinned to the corners rather than shrinking everything.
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

      {/* Parallax layer 1 — background, slower */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: slow }}
        className="pointer-events-none absolute inset-0"
      >
        <BrushBurst className="absolute -left-20 -top-16 size-48 opacity-20 sm:size-64 lg:-left-28 lg:size-[22rem]" />
        <Starburst
          variant="a"
          className="absolute left-[38%] top-[6%] size-10 text-lime/30 sm:size-14"
        />
        <Starburst
          variant="b"
          className="absolute bottom-[30%] left-[2%] hidden size-14 text-lime/30 sm:block sm:size-20"
        />
        <BrushStar
          mark="star-b"
          className="absolute right-[30%] top-[4%] hidden size-16 opacity-25 sm:block sm:size-20"
        />
        <BrushStar
          mark="blob"
          className="absolute -right-12 top-[3%] hidden size-36 opacity-25 md:block"
        />
        <Starburst
          variant="b"
          className="absolute bottom-[7%] right-[26%] size-20 text-lime/70 sm:size-24"
        />
      </motion.div>

      {/* Parallax layer 2 — foreground accents, faster and opposed */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: fast }}
        className="pointer-events-none absolute inset-0"
      >
        <Starburst
          variant="a"
          className="absolute -left-10 top-[26%] size-28 text-lime/90 sm:-left-8 sm:top-[34%] sm:size-52 lg:size-72"
        />
        <Starburst
          variant="b"
          className="absolute right-[6%] top-[12%] size-16 text-lime/80 sm:top-[16%] sm:size-20 md:right-[17%]"
        />
        <BrushStar
          mark="star-a"
          className="absolute bottom-[14%] left-[6%] size-14 opacity-80 sm:size-24"
        />
        <BrushBurst className="absolute -right-16 bottom-[18%] size-40 opacity-60 sm:size-52 lg:size-64" />
        <Starburst
          variant="a"
          className="absolute bottom-[26%] left-[26%] size-10 text-lime/60 sm:size-12"
        />
        <Starburst
          variant="b"
          className="absolute right-[36%] top-[9%] size-9 text-lime/50 sm:size-12"
        />
        <BrushStar
          mark="star-b"
          className="absolute right-[4%] top-[44%] size-12 opacity-60 sm:size-16"
        />
      </motion.div>

      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center sm:gap-8">
        <Logo size="hero" priority />

        {/* The tagline is set in WC Mano Negra Bta Bold, another commercial
            licence, so it ships as outlines rather than a webfont. */}
        <div
          role="img"
          aria-label={tagline.text}
          className="w-[min(78%,34rem)] bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${tagline.src})`,
            aspectRatio: String(tagline.aspect),
          }}
        />

        <Link
          href="/events"
          className="mt-4 inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full border border-cream/25 bg-navy/40 px-3 py-2.5 text-[0.8rem] text-cream/90 backdrop-blur transition-colors hover:border-lime hover:text-lime focus-visible:border-lime sm:mt-6 sm:gap-3 sm:px-5 sm:py-3 sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-cream/10 sm:size-10"
          >
            <ArrowDoodle className="size-5 motion-safe:animate-bounce sm:size-7" />
          </span>
          {hero.scrollCue}
        </Link>
      </div>
    </section>
  );
}

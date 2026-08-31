import Image from "next/image";
import { site } from "@/lib/content";
import { wordmark } from "@/components/brand/wordmark-paths";

/**
 * RupaWorks lockup: the brand mark standing in for the "R", then "upaWorks" in
 * the real Cocomat Pro Bold, converted to outlines.
 *
 * Cocomat Pro is a commercial licence, so it cannot ship as a webfont. The
 * wordmark is instead drawn as paths lifted from the subset embedded in the
 * asset PDF (see scripts/extract-brand-type.mjs). That also gives the orange
 * counters exactly: they are the glyphs' own inner contours, not the
 * approximated discs the Baloo 2 headings have to use.
 *
 * The lockup is artwork, so it is hidden from assistive tech and announced once
 * as "RupaWorks".
 */
const SIZES = {
  sm: "text-lg sm:text-xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-5xl md:text-6xl",
  xl: "text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl",
  /** Hero step, 1.5x `xl`. See `.logo-hero` in globals.css for why it is a
   *  real rule rather than a Tailwind arbitrary value. */
  hero: "logo-hero",
} as const;

export function Logo({
  className = "",
  size = "md",
  priority = false,
}: {
  className?: string;
  size?: keyof typeof SIZES;
  priority?: boolean;
}) {
  return (
    <span
      className={`inline-flex max-w-full items-center ${SIZES[size]} ${className}`}
    >
      <Image
        src="/brand/logo-mark.png"
        alt=""
        aria-hidden="true"
        width={120}
        height={120}
        priority={priority}
        // Sized in em so the mark tracks the wordmark at every step. It runs
        // taller than the wordmark and tucks slightly into the "u", matching
        // the proportions of the lockup in the reference.
        style={{ width: "1.1913em", height: "1.1913em", marginRight: "-0.07em" }}
        className="shrink-0"
      />
      <svg
        viewBox={wordmark.viewBox}
        aria-hidden="true"
        className="shrink-0"
        style={{ height: `${wordmark.emHeight}em`, width: `${wordmark.emWidth}em` }}
      >
        <path d={wordmark.outer} fill="var(--color-lime)" />
        <path d={wordmark.counters} fill="var(--color-orange)" />
      </svg>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}

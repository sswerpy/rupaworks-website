import Image from "next/image";
import { site } from "@/lib/content";
import { CounterText } from "@/components/brand/counter-text";

/**
 * RupaWorks lockup: the brand mark standing in for the "R", then "upaWorks" —
 * the same construction as the Canva original, where the mark *is* the R.
 *
 * All lime, with orange discs in the counters of the p, a and o, matching the
 * reference exactly. The mark was extracted from `rupaworks assets/RW
 * assets.pdf`; the wordmark there is Cocomat Pro Bold (a commercial licence),
 * so the type here is Baloo 2 — the closest free rounded display face.
 *
 * The visible glyphs read "upaWorks", so they are hidden from assistive tech
 * and the lockup is announced once, correctly, as "RupaWorks".
 */
const SIZES = {
  sm: "text-lg sm:text-xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-5xl md:text-6xl",
  // Base step is deliberately modest: at 390px the lockup has to fit the
  // column *and* leave the header room for the menu button.
  xl: "text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl",
  /**
   * Hero lockup — 1.5x the `xl` step, defined as `.logo-hero` in globals.css.
   * It has to be a real CSS rule: Tailwind's scanner drops a
   * `text-[clamp(...)]` candidate, and the lockup silently falls back to its
   * inherited size.
   */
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
      className={`inline-flex max-w-full items-center gap-0.5 font-display font-bold leading-none tracking-tight text-lime ${SIZES[size]} ${className}`}
    >
      <Image
        src="/brand/logo-mark.png"
        alt=""
        aria-hidden="true"
        width={120}
        height={120}
        priority={priority}
        // Sized in em against the lockup's own font-size, so the mark tracks
        // the wordmark through every responsive text step.
        style={{ width: "1.05em", height: "1.05em" }}
        className="shrink-0"
      />
      <CounterText aria-hidden="true">upaWorks</CounterText>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}

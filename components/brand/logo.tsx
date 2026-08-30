import Image from "next/image";
import { site } from "@/lib/content";

/**
 * RupaWorks lockup: the real brand mark standing in for the "R", followed by
 * the "upaWorks" wordmark — the same construction as the Canva original.
 *
 * The mark was extracted from `rupaworks assets/RW assets.pdf`. The wordmark
 * there is set in Cocomat Pro Bold, a commercial licence, so the type here is
 * Baloo 2 — the closest free rounded display face. See docs/REFERENCE-ASSETS.md
 * for the full font list.
 *
 * The visible glyphs read "upaWorks", so they are hidden from assistive tech
 * and the whole lockup is announced once, correctly, as "RupaWorks".
 */
const SIZES = {
  sm: "text-xl",
  md: "text-3xl",
  lg: "text-5xl sm:text-6xl",
  xl: "text-6xl sm:text-7xl lg:text-8xl",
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
      className={`inline-flex items-center gap-1 font-display font-bold tracking-tight ${SIZES[size]} ${className}`}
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
      <span aria-hidden="true">
        <span className="text-lime">upa</span>
        <span className="text-cream">Works</span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}

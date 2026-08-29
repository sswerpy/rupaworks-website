import { hero } from "@/lib/content";

/**
 * Typographic RupaWorks wordmark. Placeholder for the real logo file —
 * PRD §11 Q3 flags a clean SVG lockup as pending from Alwin. Swap this
 * component's internals once that arrives; the API stays the same.
 */
export function Logo({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const scale = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-5xl sm:text-6xl",
    xl: "text-6xl sm:text-7xl lg:text-8xl",
  }[size];

  return (
    <span
      className={`font-display font-bold tracking-tight ${scale} ${className}`}
    >
      <span className="text-sky">R</span>
      <span className="text-lime">upa</span>
      <span className="text-cream">Works</span>
      <span className="sr-only"> — {hero.tagline}</span>
    </span>
  );
}

import type { CSSProperties, ReactNode } from "react";

/**
 * Staggered section-entrance reveal (ANIMATION-SPEC §2).
 *
 * Deliberately pure CSS, and deliberately not scroll-triggered.
 *
 * This wrapper holds the site's actual content — every event card, team member
 * and resource link sits inside one — so the cost of the reveal failing is a
 * blank page, not a missed animation. A JS scroll or observer trigger has to
 * hide the content first and then be relied upon to un-hide it; anything that
 * stops that trigger firing (a hydration error, a frame callback that never
 * runs, JS disabled outright) leaves the page permanently empty.
 *
 * A CSS keyframe with `animation-fill-mode: backwards` inverts that: content is
 * visible by default and the animation is purely additive, so the worst case is
 * that the entrance doesn't play. Each section is also its own route now, so it
 * starts near the top of its page — a mount-time entrance reads much the same
 * as the scroll-triggered one did on the old single-page scroll.
 *
 * Reduced motion is handled globally in app/globals.css.
 */

export function Reveal({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds between each child's entrance. */
  stagger?: number;
}) {
  return (
    <div
      className={`reveal ${className}`}
      style={
        {
          "--reveal-stagger": `${Math.round(stagger * 1000)}ms`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

export function RevealItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function RevealListItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <li className={className}>{children}</li>;
}

"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Route-entry animation: a short fade and rise when a new page arrives.
 *
 * A CSS keyframe rather than a Framer Motion `initial`/`animate` pair, for the
 * same reason as components/reveal.tsx — this element wraps *every page on the
 * site*, so if the JS animation ever fails to run to completion the entire page
 * is left at `opacity: 0`. `animation-fill-mode: backwards` keeps the hidden
 * state inside the animation, so content is visible by default and the
 * transition is purely additive.
 *
 * Keyed on the pathname so a navigation remounts the wrapper and replays it.
 * Entry only: App Router exit animations need the navigation intercepted and
 * the outgoing tree held alive, which delays painting the page the visitor
 * actually asked for.
 *
 * Reduced motion is handled globally in app/globals.css.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}

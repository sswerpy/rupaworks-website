"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Route-entry animation. Keyed on the pathname so each navigation replays it.
 *
 * Entry only, deliberately — App Router exit animations need the navigation
 * intercepted and the outgoing tree held alive, which is fragile and delays
 * the paint of the page the visitor actually asked for. A short fade+rise on
 * arrival gives the transition its softness at none of that cost.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();

  if (reduce) return <>{children}</>;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

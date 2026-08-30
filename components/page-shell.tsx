import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Starburst } from "@/components/brand/starburst";
import { ScribbleTangle } from "@/components/brand/scribble";

/**
 * Wrapper for every non-home route: clears the fixed header, carries the
 * decorative layer the standalone pages would otherwise lack, and gives each
 * page a consistent way back home.
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <ScribbleTangle
          variant={2}
          className="absolute -right-32 -top-10 size-[30rem] opacity-20"
        />
        <Starburst className="absolute -left-8 top-64 size-24 text-orange/30" />
        <Starburst className="absolute right-[6%] bottom-40 size-20 text-lime/20" />
      </div>

      <div className="relative">
        <div className="mx-auto max-w-5xl px-6 pt-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-cream/60 transition-colors hover:text-lime"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}

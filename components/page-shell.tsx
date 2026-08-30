import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Starburst, Flower } from "@/components/brand/starburst";
import { BrushStar } from "@/components/brand/scribble";

/**
 * Wrapper for every non-home route: clears the fixed header, carries the
 * decorative layer the standalone pages would otherwise lack, and gives each
 * page a consistent way back home.
 *
 * The marks sit well outside the 5xl content column so they never crowd the
 * text; on narrow screens most of them are hidden rather than shrunk, because
 * at phone width there is no margin for them to live in.
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Hidden on phones: at 390px this sits right behind the section
            heading, and there is no margin for it to live in. */}
        <Starburst
          variant="b"
          className="absolute -left-10 top-40 hidden size-24 text-lime/25 sm:block sm:size-32 lg:-left-4"
        />
        <Flower
          tone="orange"
          className="absolute right-3 top-28 size-8 opacity-40 sm:right-4 sm:size-14 lg:right-12"
        />
        <BrushStar
          mark="star-b"
          className="absolute -right-8 top-[38%] hidden size-32 opacity-25 lg:block"
        />
        <Starburst
          variant="a"
          className="absolute bottom-48 right-2 hidden size-24 text-lime/20 sm:block lg:right-10"
        />
        <Flower
          tone="sky"
          className="absolute bottom-24 left-2 size-8 opacity-30 sm:size-12 lg:left-10"
        />
      </div>

      <div className="relative">
        <div className="mx-auto max-w-5xl px-5 pt-6 sm:px-6">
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

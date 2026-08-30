import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Starburst } from "@/components/brand/starburst";
import { BrushStar, BrushBurst } from "@/components/brand/scribble";

/**
 * Wrapper for every non-home route: clears the fixed header, carries the
 * decorative layer the standalone pages would otherwise lack, and gives each
 * page a consistent way back home.
 *
 * Decoration uses the same vocabulary as the hero — the painterly burst and
 * rough brush marks from asset pages 1 and 2, with the spiky stars from page 3
 * as a lighter accent. The flower trio is deliberately absent here; it belongs
 * beside section headings only, as in the reference.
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
        <BrushStar
          mark="star-b"
          className="absolute -right-4 top-24 size-20 opacity-35 sm:right-0 sm:size-28 lg:right-6"
        />
        <BrushStar
          mark="blob"
          className="absolute -right-10 top-[42%] hidden size-32 opacity-20 lg:block"
        />
        <Starburst
          variant="a"
          className="absolute bottom-48 right-2 hidden size-24 text-lime/20 sm:block lg:right-10"
        />
        <BrushBurst className="absolute -left-16 bottom-16 size-48 opacity-20 sm:-left-10 sm:size-64 lg:left-0 lg:size-72" />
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

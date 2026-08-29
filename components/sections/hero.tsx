import { ArrowDown } from "lucide-react";
import { hero } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Starburst } from "@/components/brand/starburst";
import { ScribbleLoop, ScribbleWave } from "@/components/brand/scribble";

/**
 * Landing hero. Structure only for now — the two-layer doodle parallax
 * (ANIMATION-SPEC §1) lands in the Hero milestone. Decorative layers are
 * already positioned so that wiring is a drop-in later.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pt-24 pb-16">
      {/* decorative background layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <ScribbleWave className="absolute inset-x-0 top-10 h-24 w-full text-sky/40" />
        <ScribbleLoop className="absolute -left-16 top-1/3 w-72 text-sky/25" />
        <ScribbleLoop className="absolute -right-20 bottom-10 w-80 rotate-45 text-sky/20" />
        <Starburst className="absolute left-[6%] top-1/2 size-28 text-lime/80" />
        <Starburst className="absolute right-[8%] top-[22%] size-16 text-lime/70" />
        <Starburst className="absolute right-[14%] bottom-[16%] size-24 text-lime/60" />
      </div>

      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-8 text-center">
        <Logo size="xl" />

        <p className="font-display text-2xl text-orange sm:text-3xl">
          {hero.tagline}
        </p>

        <a
          href="#past-events"
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-cream/25 px-5 py-3 text-sm text-cream/80 transition-colors hover:border-lime hover:text-lime focus-visible:border-lime"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-cream/10"
          >
            <ArrowDown className="size-4 motion-safe:animate-bounce" />
          </span>
          {hero.scrollCue}
        </a>
      </div>
    </section>
  );
}

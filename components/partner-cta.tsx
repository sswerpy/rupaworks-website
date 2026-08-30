import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Starburst } from "@/components/brand/starburst";

/**
 * Closing call-to-action for the pages a prospective partner school is most
 * likely to land on (PRD §4 lists them as the primary audience).
 */
export function PartnerCta() {
  return (
    <section className="px-5 pb-16 sm:px-6 sm:pb-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-lime/25 bg-navy-800/70 px-5 py-8 sm:px-10 sm:py-10">
        <Starburst
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 size-24 text-lime/15 sm:size-32"
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl text-lime sm:text-3xl md:text-4xl">
              want RupaWorks at your school?
            </h2>
            <p className="mt-3 text-sm text-cream/80 sm:text-base">
              Our workshops are free, run by students, and built around art
              fundamentals your class can keep using afterwards. Tell us about
              your school and we&rsquo;ll take it from there.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-lime px-6 py-3 font-display text-lg text-navy transition-transform hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

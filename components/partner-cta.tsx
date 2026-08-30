import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Starburst } from "@/components/brand/starburst";

/**
 * Closing call-to-action for the pages a prospective partner school is most
 * likely to land on (PRD §4 lists them as the primary audience).
 */
export function PartnerCta() {
  return (
    <section className="px-6 pb-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-lime/25 bg-navy-800/70 px-6 py-10 sm:px-10">
        <Starburst
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 size-32 text-lime/15"
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl text-lime sm:text-4xl">
              want RupaWorks at your school?
            </h2>
            <p className="mt-3 text-cream/80">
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

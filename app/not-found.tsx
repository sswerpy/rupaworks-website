import Link from "next/link";
import { nav } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Starburst } from "@/components/brand/starburst";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Starburst className="absolute -left-10 top-24 size-40 text-lime/20" />
        <Starburst className="absolute right-[8%] bottom-24 size-28 text-orange/20" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <p className="font-mono text-sm text-sky">404</p>
        <SectionHeading title="nothing here">
          <p>
            That page doesn&rsquo;t exist &mdash; it may have moved since you
            last visited. Here&rsquo;s everything that does:
          </p>
        </SectionHeading>

        <ul className="mt-10 flex flex-col divide-y divide-cream/10 border-y border-cream/10">
          {nav.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex min-h-11 items-center py-5 font-display text-2xl lowercase text-lime transition-colors hover:text-orange"
              >
                {link.heading}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className="mt-10 inline-flex min-h-11 items-center rounded-full bg-lime px-6 py-3 font-display text-lg text-navy"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

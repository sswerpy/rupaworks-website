import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { nav } from "@/lib/content";
import { Reveal, RevealItem } from "@/components/reveal";

/**
 * The home page's route directory. Each card is one destination, using the
 * heading and intro copy already defined for that section — no new prose.
 */
export function HomeTeasers() {
  return (
    <section aria-labelledby="explore-heading" className="px-5 pb-12 pt-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 id="explore-heading" className="sr-only">
          Explore RupaWorks
        </h2>

        <Reveal className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {nav.map((item) => (
            <RevealItem key={item.href} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-navy-800/70 transition-transform duration-300 hover:-translate-y-1 hover:border-lime/40"
              >
                {item.image ? (
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-800 via-navy-800/40 to-transparent"
                    />
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-2xl lowercase text-lime sm:text-3xl">
                    {item.heading}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 text-sky transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </h3>
                  <p className="text-sm text-cream/75 sm:text-base">{item.blurb}</p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

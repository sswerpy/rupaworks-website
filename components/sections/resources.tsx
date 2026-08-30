import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { resources, resourceLinks } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealListItem } from "@/components/reveal";

export function Resources() {
  return (
    <section
      id="resources"
      aria-labelledby="resources-heading"
      className="scroll-mt-20 px-6 py-16"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="resources-heading" title={resources.heading}>
          <p>{resources.intro}</p>
        </SectionHeading>

        {/* Photo panel beside the list, as in the Canva reference; stacks on mobile. */}
        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,18rem)_1fr]">
          <div className="relative hidden aspect-[492/320] overflow-hidden rounded-2xl md:block">
            <Image
              src={resources.image}
              alt={resources.imageAlt}
              fill
              sizes="18rem"
              className="object-cover"
            />
          </div>

          <Reveal stagger={0.06}>
            <ul className="flex flex-col divide-y divide-cream/10 border-y border-cream/10">
              {resourceLinks.map((res) => {
                const isPlaceholder = res.url === "#";
                return (
                  <RevealListItem key={res.name}>
                    <a
                      href={res.url}
                      target={isPlaceholder ? undefined : "_blank"}
                      rel={isPlaceholder ? undefined : "noopener noreferrer"}
                      aria-disabled={isPlaceholder || undefined}
                      className="group flex items-start gap-4 py-5 transition-colors hover:bg-navy-800/40"
                    >
                      <div className="flex-1">
                        <span className="inline-flex items-center gap-1.5 font-display text-xl text-lime underline decoration-lime/40 underline-offset-4 group-hover:decoration-lime">
                          {res.name}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 text-sky transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                        <p className="mt-1 text-cream/75">{res.description}</p>
                        {isPlaceholder ? (
                          <span className="mt-1 inline-block font-mono text-xs text-cream/40">
                            link pending
                          </span>
                        ) : null}
                      </div>
                    </a>
                  </RevealListItem>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

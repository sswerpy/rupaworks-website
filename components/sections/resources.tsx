import { ArrowUpRight } from "lucide-react";
import { resources, resourceLinks } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealListItem } from "@/components/reveal";

export function Resources() {
  return (
    <section
      id="resources"
      aria-labelledby="resources-heading"
      className="scroll-mt-20 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="resources-heading" title={resources.heading}>
          <p>{resources.intro}</p>
        </SectionHeading>

        <Reveal className="mt-12" stagger={0.06}>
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
                        <ArrowUpRight className="size-4 text-sky transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
    </section>
  );
}

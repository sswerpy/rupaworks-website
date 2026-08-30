import Image from "next/image";
import { team, members } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealItem } from "@/components/reveal";

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="scroll-mt-20 px-5 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="team-heading" title={team.heading}>
          <p>{team.intro}</p>
        </SectionHeading>

        <Reveal className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {members.map((member) => {
            const isFounder = member.role === "Founder";
            return (
              <RevealItem key={member.name} className="h-full">
                <article
                  className={`flex h-full flex-col gap-4 rounded-2xl border bg-navy-800/70 p-5 transition-transform sm:p-6 duration-300 hover:-translate-y-1 ${
                    isFounder
                      ? "border-orange/50 ring-1 ring-orange/20"
                      : "border-cream/10"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {/* Renders only once a member has a photo — the cards are
                          designed to read correctly either way. */}
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt=""
                          width={56}
                          height={56}
                          className="size-14 shrink-0 rounded-full object-cover"
                        />
                      ) : null}
                      <h3 className="text-xl text-lime sm:text-2xl md:text-3xl">
                        {member.name}
                      </h3>
                    </div>
                    <span
                      className={`font-display text-sm uppercase tracking-wide ${
                        isFounder ? "text-orange" : "text-sky"
                      }`}
                    >
                      {member.role}
                    </span>
                  </div>
                  <p className="text-sm text-cream/80 sm:text-base">{member.bio}</p>
                </article>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

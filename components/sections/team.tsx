import { team, members } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealItem } from "@/components/reveal";

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="scroll-mt-20 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="team-heading" title={team.heading}>
          <p>{team.intro}</p>
        </SectionHeading>

        <Reveal className="mt-12 grid gap-6 sm:grid-cols-2">
          {members.map((member) => {
            const isFounder = member.role === "Founder";
            return (
              <RevealItem key={member.name}>
                <article
                  className={`flex h-full flex-col gap-4 rounded-2xl border bg-navy-800/70 p-6 ${
                    isFounder
                      ? "border-orange/50 ring-1 ring-orange/20"
                      : "border-cream/10"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl text-lime sm:text-3xl">
                      {member.name}
                    </h3>
                    <span
                      className={`font-display text-sm uppercase tracking-wide ${
                        isFounder ? "text-orange" : "text-sky"
                      }`}
                    >
                      {member.role}
                    </span>
                  </div>
                  <p className="text-cream/80">{member.bio}</p>
                </article>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

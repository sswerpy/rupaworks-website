import { events, partnerSchools } from "@/lib/content";
import { Reveal, RevealItem } from "@/components/reveal";

/**
 * Impact figures. Every number is derived from lib/content so it can never go
 * stale against the event list — adding a workshop updates the strip for free.
 *
 * There is deliberately no "students reached" figure: that number appears
 * nowhere in docs/CONTENT.md, and inventing it would misrepresent the org to
 * exactly the schools and sponsors this strip exists to convince.
 *
 * No count-up animation either — docs/ANIMATION-SPEC.md rules out animated
 * numeric counters for v1.
 */
function earliestYear() {
  // Dates are stored as DD.MM.YYYY display strings (docs/CONTENT.md).
  const years = events.map((e) => Number(e.date.split(".")[2]));
  return Math.min(...years);
}

export function ImpactStats() {
  const workshops = events.filter((e) => e.category === "workshops").length;

  const stats = [
    { value: String(workshops), label: "workshops run" },
    { value: String(partnerSchools.length), label: "partner schools" },
    { value: String(earliestYear()), label: "running since" },
  ];

  return (
    <section aria-label="Our impact so far" className="px-6 py-12">
      <Reveal className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <RevealItem key={stat.label}>
            <div className="h-full rounded-2xl border border-cream/10 bg-navy-800/60 px-6 py-7 text-center">
              <p className="font-display text-5xl leading-none text-lime">
                {stat.value}
              </p>
              <p className="mt-2 text-sm uppercase tracking-wide text-cream/60">
                {stat.label}
              </p>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { MapPin, CalendarDays } from "lucide-react";
import {
  pastEvents,
  events,
  eventCategories,
  emptyCategoryNote,
  type EventCategory,
} from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealItem } from "@/components/reveal";

export function PastEvents() {
  const [active, setActive] = useState<EventCategory>("workshops");

  const shown = useMemo(
    () => events.filter((e) => e.category === active),
    [active],
  );

  const emptyNote =
    active !== "workshops" ? emptyCategoryNote[active] : null;

  return (
    <section
      id="past-events"
      aria-labelledby="past-events-heading"
      className="scroll-mt-20 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="past-events-heading" title={pastEvents.heading}>
          <p>{pastEvents.intro}</p>
          <p className="mt-3 text-base text-cream/60">{pastEvents.filterHint}</p>
        </SectionHeading>

        <div
          role="group"
          aria-label="Filter events by category"
          className="mt-10 flex flex-wrap gap-3"
        >
          {eventCategories.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(cat.id)}
                className={`min-h-11 rounded-full px-6 py-2.5 font-display text-lg lowercase transition-colors ${
                  isActive
                    ? "bg-lime text-navy"
                    : "bg-navy-700 text-orange hover:bg-navy-600"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {emptyNote ? (
          <p className="mt-12 rounded-2xl border border-dashed border-cream/20 bg-navy-800/60 px-6 py-10 text-center text-cream/70">
            {emptyNote}
          </p>
        ) : (
          <Reveal className="mt-12 flex flex-col gap-6">
            {shown.map((event) => (
              <RevealItem key={event.id}>
                <article className="grid gap-5 rounded-2xl border border-cream/10 bg-navy-800/70 p-5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:p-6">
                  <div
                    aria-hidden="true"
                    className="hidden aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br from-navy-600 to-navy-700 text-xs uppercase tracking-wide text-cream/40 sm:flex"
                  >
                    photo
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl text-lime sm:text-3xl">
                      {event.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-cream/70">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="size-4 text-sky" />
                        {event.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4 text-sky" />
                        {event.location}
                      </span>
                    </div>
                    <p className="text-cream/80">{event.description}</p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}

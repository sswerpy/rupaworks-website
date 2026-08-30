"use client";

import { useCallback, useMemo } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MapPin, CalendarDays } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  pastEvents,
  events,
  eventCategories,
  emptyCategoryNote,
  type EventCategory,
} from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealItem } from "@/components/reveal";

const isCategory = (v: string | null): v is EventCategory =>
  eventCategories.some((c) => c.id === v);

export function PastEvents() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const reduce = useReducedMotion();

  /**
   * The active filter lives in the URL rather than component state, so a
   * filtered view can be linked and shared (/events?category=fundraisers).
   */
  const raw = params.get("category");
  const active: EventCategory = isCategory(raw) ? raw : "workshops";

  const select = useCallback(
    (id: EventCategory) => {
      const next = new URLSearchParams(params);
      if (id === "workshops") next.delete("category");
      else next.set("category", id);
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const shown = useMemo(
    () => events.filter((e) => e.category === active),
    [active],
  );

  const emptyNote = active !== "workshops" ? emptyCategoryNote[active] : null;

  return (
    <section
      id="past-events"
      aria-labelledby="past-events-heading"
      className="scroll-mt-20 px-6 py-16"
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
                onClick={() => select(cat.id)}
                className={`relative min-h-11 rounded-full px-6 py-2.5 font-display text-lg lowercase transition-colors ${
                  isActive
                    ? "text-navy"
                    : "bg-navy-700 text-orange hover:bg-navy-600"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="filter-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-lime"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 34 }
                    }
                  />
                ) : null}
                <span className="relative">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {emptyNote ? (
          <p className="mt-12 rounded-2xl border border-dashed border-cream/20 bg-navy-800/60 px-6 py-10 text-center text-cream/70">
            {emptyNote}
          </p>
        ) : (
          <Reveal key={active} className="mt-12 flex flex-col gap-6">
            {shown.map((event) => (
              <RevealItem key={event.id}>
                <article className="group grid gap-5 rounded-2xl border border-cream/10 bg-navy-800/70 p-5 transition-transform duration-300 hover:-translate-y-0.5 hover:border-lime/30 sm:grid-cols-[minmax(0,14rem)_1fr] sm:p-6">
                  {event.image ? (
                    <div className="relative aspect-[492/283] overflow-hidden rounded-xl">
                      <Image
                        src={event.image}
                        alt={event.imageAlt ?? ""}
                        fill
                        sizes="(min-width: 640px) 14rem, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl text-lime sm:text-3xl">
                      {event.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-cream/70">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays
                          className="size-4 text-sky"
                          aria-hidden="true"
                        />
                        {event.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4 text-sky" aria-hidden="true" />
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

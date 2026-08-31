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

  // Only fall back to the "coming soon" note when a category is genuinely
  // empty — not just because it isn't "workshops". Both other categories
  // started this way and are now populated; this keeps the fallback correct
  // if a category is ever emptied out again.
  const emptyNote =
    active !== "workshops" && shown.length === 0 ? emptyCategoryNote[active] : null;

  return (
    <section
      id="past-events"
      aria-labelledby="past-events-heading"
      className="scroll-mt-20 px-5 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="past-events-heading" title={pastEvents.heading}>
          <p>{pastEvents.intro}</p>
          <p className="mt-3 text-base text-cream/60">{pastEvents.filterHint}</p>
        </SectionHeading>

        <div
          role="group"
          aria-label="Filter events by category"
          className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-3"
        >
          {eventCategories.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => select(cat.id)}
                className={`relative min-h-11 rounded-full px-5 py-2.5 font-display text-base lowercase transition-colors sm:px-6 sm:text-lg ${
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
          <p className="mt-8 rounded-2xl sm:mt-12 border border-dashed border-cream/20 bg-navy-800/60 px-6 py-10 text-center text-cream/70">
            {emptyNote}
          </p>
        ) : (
          <Reveal key={active} className="mt-8 flex flex-col gap-4 sm:mt-12 sm:gap-6">
            {shown.map((event) => (
              <RevealItem key={event.id}>
                <article className="group grid gap-4 rounded-2xl border border-cream/10 bg-navy-800/70 p-4 transition-transform duration-300 hover:-translate-y-0.5 hover:border-lime/30 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-5 sm:p-6 lg:grid-cols-[minmax(0,15rem)_1fr]">
                  {event.image ? (
                    <div className="relative aspect-[492/283] overflow-hidden rounded-xl">
                      <Image
                        src={event.image}
                        alt={event.imageAlt ?? ""}
                        fill
                        sizes="(min-width: 1024px) 15rem, (min-width: 640px) 13rem, calc(100vw - 3rem)"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl text-lime sm:text-2xl md:text-3xl">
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
                      {event.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-4 text-sky" aria-hidden="true" />
                          {event.location}
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm text-cream/80 sm:text-base">{event.description}</p>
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

import type { ReactNode } from "react";
import { StarburstTrio } from "@/components/brand/starburst";
import { CounterText } from "@/components/brand/counter-text";

/**
 * Shared section heading: the title in lowercase lime with orange counters,
 * then the lime/sky/orange flower trio.
 *
 * No logo mark here. It sits in the header on every page already, so repeating
 * it beside each heading was redundant.
 */
export function SectionHeading({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2
        id={id}
        className="flex flex-wrap items-center gap-x-3 gap-y-2 text-3xl text-lime sm:gap-x-4 sm:text-4xl md:text-5xl"
      >
        <CounterText className="lowercase">{title}</CounterText>
        <StarburstTrio />
      </h2>
      {children ? (
        <div className="max-w-2xl text-base text-cream/85 sm:text-lg">
          {children}
        </div>
      ) : null}
    </div>
  );
}

import type { ReactNode } from "react";
import Image from "next/image";
import { StarburstTrio } from "@/components/brand/starburst";
import { CounterText } from "@/components/brand/counter-text";

/**
 * Shared section heading, matching the Canva reference: the brand mark, the
 * title in lowercase lime with orange counters, then the lime/sky/orange
 * flower trio — "✱ past events ✱ ✱ ✱".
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
        <Image
          src="/brand/logo-mark.png"
          alt=""
          aria-hidden="true"
          width={80}
          height={80}
          className="shrink-0"
          style={{ width: "1.1em", height: "1.1em" }}
        />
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

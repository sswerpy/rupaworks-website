import type { ReactNode } from "react";
import { StarburstTrio } from "@/components/brand/starburst";

/**
 * Shared section heading: lowercase display type + the lime/sky/orange
 * starburst trio, matching the Canva reference ("past events ✳ ✳ ✳").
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
        className="flex flex-wrap items-center gap-x-4 gap-y-2 text-4xl text-lime sm:text-5xl"
      >
        <span className="lowercase">{title}</span>
        <StarburstTrio />
      </h2>
      {children ? (
        <div className="max-w-2xl text-lg text-cream/85">{children}</div>
      ) : null}
    </div>
  );
}

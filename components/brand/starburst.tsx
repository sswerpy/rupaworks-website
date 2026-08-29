/** Hand-drawn asterisk / star-burst accent, echoing the Canva reference. */
export function Starburst({
  className = "",
  strokeWidth = 3,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      >
        <line x1="12" y1="2.5" x2="12" y2="21.5" />
        <line x1="2.5" y1="12" x2="21.5" y2="12" />
        <line x1="5.2" y1="5.2" x2="18.8" y2="18.8" />
        <line x1="18.8" y1="5.2" x2="5.2" y2="18.8" />
      </g>
    </svg>
  );
}

/** The lime / sky / orange trio used beside section headings. */
export function StarburstTrio({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} aria-hidden="true">
      <Starburst className="size-5 text-lime" />
      <Starburst className="size-5 text-sky" />
      <Starburst className="size-5 text-orange" />
    </span>
  );
}

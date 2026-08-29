/**
 * Loose hand-drawn scribble line art used as a decorative background layer.
 * Purely ornamental — always aria-hidden. Parallax wiring comes in a later phase.
 */

export function ScribbleLoop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M40 120C10 70 60 20 120 40c50 17 40 90 0 96-46 7-70-40-40-78 26-33 92-45 150-20 44 19 60 70 30 96-24 21-70 14-84-16"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ScribbleWave({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 32C50 8 100 8 150 30s100 24 150 2 100-28 150-6 100 24 150 2 100-28 150-6 100 24 150 2 100-28 150-6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Route-level loading state. Deliberately quiet — pages here are static and
 * resolve almost instantly, so this should register as a beat, not a spinner.
 */
export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-6">
      <p className="font-display text-2xl lowercase text-cream/40">
        loading&hellip;
      </p>
    </div>
  );
}

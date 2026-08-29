import { Logo } from "@/components/brand/logo";
import { nav } from "@/lib/content";

/**
 * Minimal single-page nav. No routes (PRD §6) — just in-page anchors.
 * Links collapse away on the smallest screens to avoid overflow;
 * the hero + scroll cue carry navigation there.
 */
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="rounded" aria-label="RupaWorks, back to top">
          <Logo size="sm" />
        </a>
        <nav aria-label="Sections" className="hidden sm:block">
          <ul className="flex items-center gap-6 text-sm text-cream/75">
            {nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-lime"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

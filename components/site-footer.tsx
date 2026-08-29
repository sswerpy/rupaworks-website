import { hero } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-cream/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 text-center text-sm text-cream/50">
        <p className="font-display text-base text-cream/70">
          {hero.wordmark} — {hero.tagline}
        </p>
        <p>Bandung, Indonesia · a youth-run art-education initiative</p>
        <p>© {new Date().getFullYear()} RupaWorks</p>
      </div>
    </footer>
  );
}

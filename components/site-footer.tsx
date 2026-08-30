import Link from "next/link";
import {
  site,
  nav,
  contact,
  socials,
  siteCredit,
  runningSince,
} from "@/lib/content";

export function SiteFooter() {
  const links = socials.filter((s) => s.url);

  return (
    <footer className="border-t border-cream/10 px-5 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:flex-wrap sm:justify-between">
          <div className="max-w-xs">
            <p className="font-display text-xl text-cream/90">
              {site.name}, {site.tagline}
            </p>
            <p className="mt-2 text-sm text-cream/50">
              {site.locality}, {site.country} &middot; a youth-run art-education
              initiative, running since {runningSince}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2 text-sm">
              {nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 transition-colors hover:text-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href={`mailto:${contact.email}`}
              className="text-cream/70 transition-colors hover:text-lime"
            >
              {contact.email}
            </a>
            {links.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 transition-colors hover:text-lime"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1 border-t border-cream/10 pt-6 text-sm text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          <p>
            {siteCredit.prefix}{" "}
            <a
              href={siteCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/60 underline underline-offset-4 transition-colors hover:text-lime"
            >
              {siteCredit.handle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

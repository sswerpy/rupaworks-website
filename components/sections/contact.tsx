import { Mail, MapPin } from "lucide-react";
import { contact, site, socials } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";

export function Contact() {
  /**
   * Read on the server so the key itself never reaches the client — only the
   * yes/no. Without it the form is replaced by a plain mailto, rather than a
   * send button that would quietly fail.
   */
  const emailConfigured = Boolean(process.env.RESEND_API_KEY);
  const links = socials.filter((s) => s.url);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 px-5 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="contact-heading" title={contact.heading}>
          <p>{contact.intro}</p>
        </SectionHeading>

        <div className="mt-8 grid gap-10 sm:mt-12 md:grid-cols-[1fr_minmax(0,16rem)] md:gap-12 lg:grid-cols-[1fr_minmax(0,18rem)]">
          <div>
            <p className="mb-8 max-w-xl text-cream/75">{contact.formIntro}</p>

            {emailConfigured ? (
              <ContactForm fallbackEmail={contact.email} />
            ) : (
              <div className="flex max-w-xl flex-col gap-4 rounded-2xl border border-dashed border-cream/20 bg-navy-800/60 px-6 py-8">
                <p className="text-cream/80">
                  The message form isn&rsquo;t switched on yet. In the meantime,
                  email us directly &mdash; we read everything that comes in.
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 w-fit max-w-full items-center gap-3 rounded-full bg-lime px-5 py-3 font-display text-base text-navy transition-transform hover:-translate-y-0.5 sm:px-6 sm:text-lg"
                >
                  <Mail className="size-5" aria-hidden="true" />
                  {contact.email}
                </a>
                <p className="font-mono text-xs text-cream/40">
                  Set RESEND_API_KEY to enable the form &mdash; see .env.example.
                </p>
              </div>
            )}
          </div>

          <aside className="flex flex-col gap-6 text-cream/75">
            <div>
              <h3 className="font-display text-lg text-lime">Email</h3>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-lime"
              >
                <Mail className="size-4 text-sky" aria-hidden="true" />
                {contact.email}
              </a>
            </div>

            <div>
              <h3 className="font-display text-lg text-lime">Where we are</h3>
              <p className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-sky" aria-hidden="true" />
                {site.locality}, {site.country}
              </p>
            </div>

            {links.length ? (
              <div>
                <h3 className="font-display text-lg text-lime">Follow along</h3>
                <ul className="flex flex-col gap-1">
                  {links.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-lime"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {contact.pending ? (
              <p className="font-mono text-xs text-cream/40">
                Placeholder address &mdash; final contact details pending
                (PRD §11 Q1).
              </p>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}

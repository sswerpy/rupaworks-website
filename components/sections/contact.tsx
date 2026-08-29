import { Mail } from "lucide-react";
import { contact } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="contact-heading" title={contact.heading}>
          <p>{contact.intro}</p>
        </SectionHeading>

        <div className="mt-10 flex flex-col gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-lime px-6 py-3 font-display text-lg text-navy transition-opacity hover:opacity-90"
          >
            <Mail className="size-5" />
            {contact.email}
          </a>

          {contact.pending ? (
            <p className="font-mono text-xs text-cream/40">
              Placeholder — final contact details pending (PRD §11 Q1).
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

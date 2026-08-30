import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { Contact } from "@/components/sections/contact";
import { pageMeta } from "@/lib/content";

export const metadata: Metadata = {
  title: pageMeta["/contact"].title,
  description: pageMeta["/contact"].description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <Contact />
    </PageShell>
  );
}

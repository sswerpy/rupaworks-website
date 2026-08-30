import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { Team } from "@/components/sections/team";
import { PartnerCta } from "@/components/partner-cta";
import { pageMeta } from "@/lib/content";

export const metadata: Metadata = {
  title: pageMeta["/team"].title,
  description: pageMeta["/team"].description,
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <PageShell>
      <Team />
      <PartnerCta />
    </PageShell>
  );
}

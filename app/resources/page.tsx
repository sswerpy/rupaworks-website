import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { Resources } from "@/components/sections/resources";
import { pageMeta } from "@/lib/content";

export const metadata: Metadata = {
  title: pageMeta["/resources"].title,
  description: pageMeta["/resources"].description,
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <PageShell>
      <Resources />
    </PageShell>
  );
}

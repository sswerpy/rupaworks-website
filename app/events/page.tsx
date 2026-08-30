import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/page-shell";
import { PastEvents } from "@/components/sections/past-events";
import { PartnerCta } from "@/components/partner-cta";
import { pageMeta } from "@/lib/content";

export const metadata: Metadata = {
  title: pageMeta["/events"].title,
  description: pageMeta["/events"].description,
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <PageShell>
      {/* PastEvents reads the ?category= filter from useSearchParams, which
          Next requires be wrapped in a Suspense boundary. */}
      <Suspense fallback={<div className="min-h-screen" />}>
        <PastEvents />
      </Suspense>
      <PartnerCta />
    </PageShell>
  );
}

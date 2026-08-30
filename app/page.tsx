import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { HomeTeasers } from "@/components/sections/home-teasers";
import { ImpactStats } from "@/components/impact-stats";
import { PartnerCta } from "@/components/partner-cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <HomeTeasers />
      <PartnerCta />
    </>
  );
}

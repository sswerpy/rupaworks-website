import type { Metadata } from "next";
import { Baloo_2, Figtree, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageTransition } from "@/components/page-transition";
import { site, members, partnerSchools, contact } from "@/lib/content";

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

/**
 * Organization schema so schools and sponsors searching for RupaWorks get a
 * real knowledge-panel entry rather than a bare link. Built from lib/content
 * so it can never drift from the visible copy.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "EducationalOrganization"],
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.locality,
    addressCountry: site.country,
  },
  founder: {
    "@type": "Person",
    name: members.find((m) => m.role === "Founder")?.name,
  },
  member: members.map((m) => ({ "@type": "Person", name: m.name })),
  knowsAbout: ["Art education", "Character design", "Art fundamentals"],
  memberOf: partnerSchools.map((s) => ({
    "@type": "EducationalOrganization",
    name: s,
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${baloo.variable} ${figtree.variable} ${jetbrains.variable} h-full`}
    >
      <body className="grain flex min-h-full flex-col">
        <script
          type="application/ld+json"
          // Serialized from a literal defined above — no user input reaches
          // this. `<` is still escaped so a stray "</script>" in future
          // lib/content.ts copy can't break out of the tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-display focus:text-navy"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        <main id="main" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

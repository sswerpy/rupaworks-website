"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { SiteNav } from "@/components/site-nav";

/**
 * Fixed header. Transparent over the hero photo, then picking up a backdrop
 * once the page scrolls so the nav stays legible against page content.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-cream/10 bg-navy/85 backdrop-blur"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="min-w-0 rounded" aria-label="RupaWorks, home">
          <Logo size="sm" />
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}

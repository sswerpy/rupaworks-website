import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { PastEvents } from "@/components/sections/past-events";
import { Team } from "@/components/sections/team";
import { Resources } from "@/components/sections/resources";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="top" className="flex-1">
        <Hero />
        <PastEvents />
        <Team />
        <Resources />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

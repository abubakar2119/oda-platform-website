import { Contribute } from "@/components/contribute";
import { LocalSetupTeaser } from "@/components/local-setup-teaser";
import { DataOverview } from "@/components/data-overview";
import { PlatformScreens } from "@/components/platform-screens";
import { Developer } from "@/components/developer";
import { Documentation } from "@/components/documentation";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TechStack } from "@/components/tech-stack";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <DataOverview />
        <PlatformScreens />
        <Features />
        <HowItWorks />
        <TechStack />
        <Documentation />
        <LocalSetupTeaser />
        <Developer />
        <Contribute />
      </main>
      <SiteFooter />
    </>
  );
}

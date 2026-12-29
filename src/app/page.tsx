import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { KineticCapabilitiesMarquee } from "@/components/sections/KineticCapabilitiesMarquee";
import { CompanyIntroSection } from "@/components/sections/CompanyIntroSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { EngineeringPhilosophySection } from "@/components/sections/EngineeringPhilosophySection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { GlobalCollaborationSection } from "@/components/sections/GlobalCollaborationSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <KineticCapabilitiesMarquee />
      <CompanyIntroSection />
      <ProductShowcaseSection />
      <EngineeringPhilosophySection />
      <InsightsSection />
      <GlobalCollaborationSection />
      <ClosingCtaSection />
    </>
  );
}

import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CompanyIntroSection } from "@/components/sections/CompanyIntroSection";
import { DivisionsSection } from "@/components/sections/DivisionsSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { EngineeringPhilosophySection } from "@/components/sections/EngineeringPhilosophySection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { GlobalCollaborationSection } from "@/components/sections/GlobalCollaborationSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <DivisionsSection />
      <CapabilitiesSection />
      <ProductShowcaseSection />
      <EngineeringPhilosophySection />
      <InsightsSection />
      <GlobalCollaborationSection />
      <ClosingCtaSection />
    </>
  );
}

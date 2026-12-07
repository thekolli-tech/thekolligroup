import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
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
      <CompanyIntroSection />
      <ProductShowcaseSection />
      <EngineeringPhilosophySection />
      <InsightsSection />
      <GlobalCollaborationSection />
      <ClosingCtaSection />
    </>
  );
}

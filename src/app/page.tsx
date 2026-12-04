import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { DivisionsSection } from "@/components/sections/DivisionsSection";
import { HybridModelSection } from "@/components/sections/HybridModelSection";
import { EngineeringPhilosophySection } from "@/components/sections/EngineeringPhilosophySection";
import { GlobalCollaborationSection } from "@/components/sections/GlobalCollaborationSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DivisionsSection />
      <HybridModelSection />
      <EngineeringPhilosophySection />
      <GlobalCollaborationSection />
      <ClosingCtaSection />
    </>
  );
}

import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { TechnologiesExperience } from "@/components/experiences/TechnologiesExperience";

export const metadata: Metadata = constructMetadata({
  title: "THEKOLLI TECH — A THEKOLLI GROUP Product",
  description:
    "THEKOLLI TECH builds enterprise software, applied artificial intelligence, and cybersecurity systems. A THEKOLLI GROUP Product.",
  path: "/products/technologies",
});

export default function TechnologiesStandalonePage() {
  return <TechnologiesExperience />;
}

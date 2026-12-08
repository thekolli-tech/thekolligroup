import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { RitualsExperience } from "@/components/experiences/RitualsExperience";

export const metadata: Metadata = constructMetadata({
  title: "THEKOLLI RITUALS — A THEKOLLI GROUP Product",
  description:
    "THEKOLLI RITUALS — A THEKOLLI GROUP Product. Rooted in Nature. Made for You. Botanical Beauty & Personal Care.",
  path: "/products/rituals",
});

export default function RitualsStandalonePage() {
  return <RitualsExperience />;
}

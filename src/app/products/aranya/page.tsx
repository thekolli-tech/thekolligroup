import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { AranyaExperience } from "@/components/experiences/AranyaExperience";

export const metadata: Metadata = constructMetadata({
  title: "ARANYA — A THEKOLLI GROUP Product",
  description:
    "ARANYA — A THEKOLLI GROUP Product. Rooted in Nature. Made for You. Botanical Beauty & Personal Care.",
  path: "/products/aranya",
});

export default function AranyaStandalonePage() {
  return <AranyaExperience />;
}

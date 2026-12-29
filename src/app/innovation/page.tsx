import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { engineeringStations } from "@/config/philosophy";

export const metadata: Metadata = constructMetadata({
  title: "Innovation & Approach",
  description:
    "How THEKOLLI Technologies engineers: Architecture, Precision, Research, and Practical Innovation.",
  path: "/innovation",
});

export default function InnovationPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
            Innovation &amp; Approach
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98]">
            How we engineer.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[var(--ink)]/85">
            True innovation is not the pursuit of noveltyÃ¢â‚¬â€it is the disciplined refinement of architecture, specification, experimentation, and practical execution.
          </p>
        </div>

        <div className="my-16 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {engineeringStations.map((station) => (
            <div
              key={station.number}
              className="border border-[var(--ink)] p-8 transition-colors hover:bg-[var(--bg2)]/25"
            >
              <span className="font-mono-tech text-xs text-[#D4A359]">
                {station.number}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                {station.title}
              </h2>
              <p className="mt-3 font-body text-base font-medium text-[var(--ink)]">
                {station.summary}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-[var(--ink)]/80">
                {station.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link href="/engineering" className="tk-pill verm">
            View our disciplines
          </Link>
          <Link href="/contact" className="tk-pill">
            Collaborate with us
          </Link>
        </div>
      </div>
    </div>
  );
}

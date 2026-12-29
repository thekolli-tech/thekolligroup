"use client";

import React from "react";
import Link from "next/link";

const MARQUEE_ITEMS = [
  "Custom AI Agents & Multi-Agent Systems",
  "Enterprise Software Architecture",
  "Custom LLMs & RAG Knowledge Systems",
  "Zero-Trust Cybersecurity & Red-Teaming",
  "AI & Business Process Automation",
  "Private AI Cloud & Model Optimization",
  "Website, Web App & Mobile Engineering",
  "Technical SEO & Generative Engine Optimization (GEO)",
  "Legacy Modernization & API Interoperability",
  "Multimodal AI & Computer Vision",
];

export function KineticCapabilitiesMarquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Core Engineering Capabilities Ticker"
      className="relative overflow-hidden border-b border-white/10 bg-[#0C0C0F] py-4"
    >
      {/* Left & Right Liquid Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0C0C0F] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0C0C0F] to-transparent sm:w-28"
      />

      <div className="tk-marquee flex w-max items-center gap-6">
        {items.map((label, idx) => (
          <Link
            key={`${label}-${idx}`}
            href="/services"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#D4D4D8] no-underline transition-colors hover:border-[#D4A359]/50 hover:text-[#E8C68A]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4A359]" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

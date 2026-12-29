import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { divisionsData } from "@/config/capabilities";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { FounderSection } from "@/components/sections/FounderSection";

export const metadata: Metadata = constructMetadata({
  title: "About",
  description:
    "About THEKOLLI Technologies Ã¢â‚¬â€ a global technology company building proprietary products and delivering enterprise software, artificial intelligence, and cybersecurity solutions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-[#09090B] py-20 lg:py-28">
      <div className="tk-wrap">
        {/* Hero / Identity */}
        <div className="max-w-3xl">
          <p className="tk-eyebrow">About {siteConfig.legalName}</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold leading-[0.98] text-[#F5F5F7]">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#A1A1AA]">
            {siteConfig.description}
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        {/* Hybrid Business Model & Brand Lockup */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
              Hybrid Operating Model
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F5F5F7]">
              Proprietary products and specialized technology services.
            </h2>
            <p className="font-body text-base leading-relaxed text-[#A1A1AA]">
              THEKOLLI Technologies operates with a hybrid model designed for global relevance: we develop proprietary technology products internally while delivering enterprise software, applied artificial intelligence, and cybersecurity services for organizations.
            </p>
            <p className="font-body text-base leading-relaxed text-[#A1A1AA]">
              This dual structure keeps our engineering grounded in real-world operational demands while allowing our product architecture to benefit from disciplined, repeatable systems design.
            </p>
          </div>

          <div className="tk-liquid-glass rounded-[28px] p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#F5F5F7]/10 pb-4">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
                {siteConfig.legalName}
              </span>
              <span className="font-mono-tech text-xs text-[#A1A1AA]">
                Global Market
              </span>
            </div>

            <div className="my-10 flex items-center justify-center">
              <BrandLogo className="w-44" showTechnologies technologiesLayout="stacked" />
            </div>

            <div className="border-t border-[#F5F5F7]/10 pt-4 font-mono-tech text-xs text-[#A1A1AA]">
              {siteConfig.businessModel}
            </div>
          </div>
        </div>

        {/* Three Official Divisions */}
        <div className="mt-20">
          <p className="tk-eyebrow">Official Divisions</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F5F7]">
            Three focused pillars of engineering.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {divisionsData.map((div) => (
              <Link
                key={div.id}
                href={div.href}
                className="tk-liquid-glass block rounded-[24px] p-7 no-underline transition-colors hover:border-[#D4A359]/40"
              >
                <span className="font-mono-tech text-xs text-[#D4A359]">
                  Division {div.index}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
                  {div.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#A1A1AA]">
                  {div.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Dedicated Founder & CEO Section */}
        <FounderSection />

        {/* Engineering Approach, Long-Term Vision & Commitment */}
        <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-[24px] border border-[#F5F5F7]/12 bg-[#FDFBF7] p-8">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
              Approach to Engineering
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7]">
              Clarity before complexity.
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-[#A1A1AA]">
              We prioritize clear system boundaries, maintainable codebases, deterministic security controls, and honest technical trade-offs over unnecessary complexity.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#F5F5F7]/12 bg-[#FDFBF7] p-8">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
              Long-Term Vision
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7]">
              Built to endure.
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-[#A1A1AA]">
              Our goal is to build technology products and engineering practices that remain dependable as tools, models, and business environments evolve.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#F5F5F7] p-8 text-[#09090B]">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
              Our Commitment
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold">
              Useful technology.
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-[#27272A]">
              Every system we design is measured by real operational usefulnessÃ¢â‚¬â€helping organizations work with greater clarity, speed, and security.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link href="/services" className="tk-pill verm big">
            Explore Services &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

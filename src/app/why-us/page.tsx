import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { whyUsPillars } from "@/config/content";
import { deliverySteps } from "@/config/capabilities";
import { GlassSurface } from "@/components/ui/GlassSurface";

export const metadata: Metadata = constructMetadata({
  title: "Why Us",
  description:
    "Why organizations partner with THEKOLLI GROUP for enterprise software, applied AI, and zero-trust cybersecurity.",
  path: "/why-us",
});

export default function WhyUsPage() {
  return (
    <div className="bg-[#09090B] py-20 lg:py-28">
      <div className="tk-wrap">
        {/* Balanced 2-Column Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Why THEKOLLI GROUP</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold text-[#F5F5F7]">
              Engineered to endure.
            </h1>
          </div>
          <p className="max-w-md font-body text-base leading-relaxed text-[#A1A1AA] md:text-right">
            Architectural clarity, security-by-design, and product-grade discipline across every software, AI, and infrastructure engagement.
          </p>
        </div>

        {/* 6 Core Differentiators */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyUsPillars.map((pillar) => (
            <GlassSurface key={pillar.number} className="rounded-[28px] p-8">
              <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                {pillar.number}
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F5F7]">
                {pillar.title}
              </h2>
              <p className="mt-3 font-body text-base font-medium text-[#E4E4E7]">
                {pillar.summary}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-[#A1A1AA]">
                {pillar.detail}
              </p>
            </GlassSurface>
          ))}
        </div>

        {/* 4-Stage Delivery Standard */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="tk-eyebrow">Execution Standard</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5F5F7] sm:text-4xl">
                Predictable four-stage delivery.
              </h2>
            </div>
            <Link href="/services" className="tk-pill self-start md:self-auto">
              View All 14 Services &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliverySteps.map((step) => (
              <GlassSurface key={step.step} className="rounded-3xl p-6">
                <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                  {step.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold uppercase text-[#F5F5F7]">
                  {step.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#A1A1AA]">
                  {step.description}
                </p>
              </GlassSurface>
            ))}
          </div>
        </div>

        {/* Direct CTA */}
        <div className="mt-14">
          <GlassSurface variant="gold" className="rounded-[32px] p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="tk-eyebrow">Partner With Us</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5F5F7]">
                  Ready to build something resilient?
                </h2>
                <p className="mt-2 font-body text-sm text-[#A1A1AA]">
                  Share your project goals or technical challenges and our team will respond directly.
                </p>
              </div>
              <Link href="/contact" className="tk-pill verm big shrink-0">
                Start a Conversation &rarr;
              </Link>
            </div>
          </GlassSurface>
        </div>
      </div>
    </div>
  );
}

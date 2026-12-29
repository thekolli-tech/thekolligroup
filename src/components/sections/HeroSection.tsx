"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { LiquidAmbientCanvas } from "@/components/ui/GlassSurface";
import { HeroLiquidSculpture } from "@/components/sections/HeroLiquidSculpture";

const MOBILE_PILLARS = [
  { label: "Enterprise Software", href: "/enterprise-software" },
  { label: "Applied AI & Agents", href: "/artificial-intelligence" },
  { label: "Zero-Trust Security", href: "/cybersecurity" },
  { label: "14+ Practices", href: "/services" },
];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="THEKOLLI GROUP Technology Overview"
      className="tk-blueprint-bg relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10 bg-[#09090B] py-16 lg:py-24"
    >
      {/* Drifting Liquid Gold & Platinum Caustics */}
      <LiquidAmbientCanvas />

      <div className="tk-wrap relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* Left Column: Editorial Headline & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <h1 className="font-display text-[clamp(3.3rem,7vw,6rem)] font-semibold leading-[0.94] tracking-[-0.025em] text-[#F5F5F7]">
            {siteConfig.tagline}
          </h1>

          <p className="mt-7 max-w-xl font-body text-xl leading-relaxed text-[#A1A1AA] sm:text-2xl">
            {siteConfig.heroSupportingCopy}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="#ecosystem" className="tk-pill verm big">
              Explore Divisions &rarr;
            </Link>
            <Link href="/services" className="tk-pill big">
              Service Portfolio &rarr;
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Liquid Glass Spatial Wave Stage */}
        <div className="lg:col-span-6">
          <HeroLiquidSculpture />
        </div>

        {/* Mobile Capability Pills */}
        <div className="grid grid-cols-2 gap-2.5 sm:hidden">
          {MOBILE_PILLARS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="tk-liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-3 py-2.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#F5F5F7] no-underline"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A359]" />
              <span className="truncate">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

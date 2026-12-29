"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { LiquidAmbientCanvas } from "@/components/ui/GlassSurface";
import { AntigravityParticleField } from "@/components/ui/AntigravityParticleField";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="THEKOLLI GROUP Technology Overview"
      className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      {/* Drifting Liquid Gold & Platinum Caustics */}
      <LiquidAmbientCanvas />

      {/* Interactive Antigravity Magnetic Particle & Constellation Field */}
      <AntigravityParticleField />

      <div className="tk-wrap relative z-20">
        {/* Centered Editorial Hero */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="font-display text-[clamp(3.3rem,7.2vw,6.2rem)] font-semibold leading-[0.94] tracking-[-0.025em] text-[#F5F5F7]">
            {siteConfig.tagline}
          </h1>

          <p className="mx-auto mt-7 max-w-2xl font-body text-xl leading-relaxed text-[#A1A1AA] sm:text-2xl">
            {siteConfig.heroSupportingCopy}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/services" className="tk-pill verm big">
              Service Portfolio &rarr;
            </Link>
            <Link href="/clients" className="tk-pill big">
              Our Clients &rarr;
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

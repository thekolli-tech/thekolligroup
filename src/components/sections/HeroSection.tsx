"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { LiquidAmbientCanvas } from "@/components/ui/GlassSurface";
import { AntigravityParticleField } from "@/components/ui/AntigravityParticleField";

const FLOATING_NODES = [
  {
    label: "Architectural Clarity",
    pos: "top-14 left-[6%] hidden lg:inline-flex",
    duration: 5.8,
    delay: 0.2,
  },
  {
    label: "Zero-Trust Systems",
    pos: "top-20 right-[7%] hidden lg:inline-flex",
    duration: 6.6,
    delay: 0.45,
  },
  {
    label: "Applied Intelligence",
    pos: "bottom-16 left-[9%] hidden lg:inline-flex",
    duration: 6.2,
    delay: 0.3,
  },
  {
    label: "Global Engineering",
    pos: "bottom-14 right-[8%] hidden lg:inline-flex",
    duration: 7.0,
    delay: 0.55,
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="THEKOLLI GROUP Technology Overview"
      className="tk-blueprint-bg relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      {/* Drifting Liquid Gold & Platinum Caustics */}
      <LiquidAmbientCanvas />

      {/* Interactive Antigravity Magnetic Particle & Constellation Field */}
      <AntigravityParticleField />

      {/* Weightless Floating Glass Nodes (Desktop Perimeter) */}
      {FLOATING_NODES.map((node) => (
        <motion.div
          key={node.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: [-7, 7, -7] }}
          transition={{
            opacity: { duration: 0.7, delay: node.delay },
            y: {
              duration: node.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: node.delay,
            },
          }}
          className={`tk-liquid-glass pointer-events-none absolute z-10 items-center gap-2.5 rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#E4E4E7] ${node.pos}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4A359] shadow-[0_0_8px_#D4A359]" />
          <span>{node.label}</span>
        </motion.div>
      ))}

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

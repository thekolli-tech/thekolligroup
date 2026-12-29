"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

const FLOATING_PILLARS = [
  {
    label: "Enterprise Software",
    href: "/enterprise-software",
    pos: "top-2 left-0 sm:left-4",
    delay: 0.15,
  },
  {
    label: "Applied AI & Agents",
    href: "/artificial-intelligence",
    pos: "top-16 right-0 sm:right-2",
    delay: 0.25,
  },
  {
    label: "Zero-Trust Security",
    href: "/cybersecurity",
    pos: "bottom-8 left-2 sm:left-6",
    delay: 0.35,
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="THEKOLLI GROUP Technology Overview"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090B] py-16 lg:py-28"
    >
      {/* Warm Champagne Gold & Silver Ambient Studio Glow for Liquid Glass Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] h-96 w-96 rounded-full bg-[#D4A359]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-80px] left-[40%] h-80 w-80 rounded-full bg-[#E4E4E7]/10 blur-3xl"
      />

      <div className="tk-wrap relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Editorial Headline & Positioning (Top pill removed) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <h1 className="font-display text-[clamp(3.2rem,6.8vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.025em] text-[#F5F5F7]">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-[#A1A1AA] sm:text-xl">
            {siteConfig.heroSupportingCopy}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="#ecosystem" className="tk-pill verm big">
              Explore Divisions &rarr;
            </Link>
            <Link href="/services" className="tk-pill big">
              14+ Engineering Services &rarr;
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Sculptural Liquid Glass Emblem Showcase (Replaces Core Architecture Card) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[360px] items-center justify-center lg:col-span-6 lg:min-h-[430px]"
        >
          {/* Concentric Silver & Champagne Gold Orbital Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-white/10 sm:h-[380px] sm:w-[380px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-[#D4A359]/25 sm:h-[290px] sm:w-[290px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-44 w-44 rounded-full bg-[#D4A359]/12 blur-2xl"
          />

          {/* Centerpiece Sculpted K Emblem */}
          <div className="relative z-10 flex flex-col items-center">
            <BrandLogo
              className="w-36 sm:w-44"
              priority
              showTechnologies
              technologiesLayout="stacked"
            />
          </div>

          {/* Floating Liquid Glass Capability Badges */}
          {FLOATING_PILLARS.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: item.delay, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute z-20 hidden sm:block ${item.pos}`}
            >
              <Link
                href={item.href}
                className="tk-liquid-glass inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#F5F5F7] no-underline hover:text-[#E8C68A]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4A359]" />
                {item.label}
              </Link>
            </motion.div>
          ))}

          {/* Bottom-Right Direct Delivery Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-4 right-0 z-20 hidden sm:block sm:right-4"
          >
            <Link
              href="/contact"
              className="tk-liquid-glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#E8C68A] no-underline"
            >
              Global Delivery &rarr;
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { divisionsData } from "@/config/capabilities";
import { GlassSurface, LiquidAmbientCanvas } from "@/components/ui/GlassSurface";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="THEKOLLI GROUP Technology Overview"
      className="tk-blueprint-bg relative overflow-hidden border-b border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      {/* Drifting Liquid Gold & Platinum Caustics */}
      <LiquidAmbientCanvas />

      <div className="tk-wrap relative z-10">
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
            <Link href="#ecosystem" className="tk-pill verm big">
              Explore Divisions &rarr;
            </Link>
            <Link href="/services" className="tk-pill big">
              Service Portfolio &rarr;
            </Link>
          </div>
        </motion.div>

        {/* Interactive 3-Column Liquid Glass Architecture Dock */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {divisionsData.map((division) => (
            <Link
              key={division.id}
              href={division.href}
              className="block no-underline"
            >
              <GlassSurface className="flex h-full flex-col justify-between rounded-[26px] p-7 transition-transform duration-300 hover:-translate-y-1.5">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                      {division.index}
                    </span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                      Division
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#E8C68A]">
                    {division.title}
                  </h2>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#A1A1AA]">
                    {division.subtitle}
                  </p>
                </div>

                <span className="mt-6 inline-block font-mono-tech text-xs font-medium text-[#D4A359]">
                  Explore &rarr;
                </span>
              </GlassSurface>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

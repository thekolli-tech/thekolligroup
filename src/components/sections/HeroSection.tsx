"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { divisionsData } from "@/config/capabilities";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = divisionsData[activeIdx];

  return (
    <section
      id="top"
      aria-label="THEKOLLI Technologies Overview"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#F8F4EC] py-14 lg:py-24"
    >
      {/* Subtle Solid-Tinted Ambient Depth Spheres for Liquid Glass Refraction (Zero Gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-[#D9B99B]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-60px] left-[45%] h-64 w-64 rounded-full bg-[#A52E27]/12 blur-3xl"
      />

      <div className="tk-wrap relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Editorial Headline & Positioning */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <span className="tk-pill text-xs font-mono-tech uppercase tracking-widest text-[#8E1B22] min-h-[34px] px-4">
            {siteConfig.legalName} &middot; {siteConfig.positioning}
          </span>

          <h1 className="mt-6 font-display text-[clamp(3rem,6.5vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#342722]">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-[#5C4B44] sm:text-xl">
            {siteConfig.heroSupportingCopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="#divisions" className="tk-pill verm big">
              Explore Our Capabilities &rarr;
            </Link>
            <Link
              href="/contact"
              className="font-mono-tech text-xs uppercase tracking-widest text-[#342722] underline decoration-[#8E1B22]/50 underline-offset-4 transition-colors hover:text-[#8E1B22]"
            >
              Start a Conversation &rarr;
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Liquid Glass Brand & Division Prism */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="tk-liquid-glass rounded-[28px] p-7 sm:p-8">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#342722]/10 pb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#5C4B44]">
                Core Architecture
              </span>
              <span className="font-mono-tech text-[11px] text-[#A52E27]">
                0{activeIdx + 1} / 03
              </span>
            </div>

            {/* Transparent Burgundy & Gold K Logo (Zero Background Box) */}
            <div className="my-7 flex items-center justify-center">
              <BrandLogo className="w-52 sm:w-56" priority showTechnologies technologiesLayout="stacked" />
            </div>

            {/* Smooth Interactive Division Switcher */}
            <div
              role="tablist"
              aria-label="Core Divisions"
              className="grid grid-cols-3 gap-2 rounded-2xl bg-[#342722]/6 p-1.5"
            >
              {divisionsData.map((div, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={div.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-xl px-2 py-2.5 text-center font-mono-tech text-[11px] transition-all duration-300 cursor-pointer ${
                      active
                        ? "bg-[#342722] text-[#F8F4EC] shadow-sm"
                        : "text-[#342722]/75 hover:text-[#342722]"
                    }`}
                  >
                    {div.index} &middot;{" "}
                    {idx === 0 ? "Software" : idx === 1 ? "AI" : "Security"}
                  </button>
                );
              })}
            </div>

            {/* Smooth Animated Division Detail */}
            <div className="mt-5 min-h-[120px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="font-display text-2xl font-bold text-[#342722]">
                    {current.title}
                  </h2>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#5C4B44]">
                    {current.description}
                  </p>
                  <Link
                    href={current.href}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[#A52E27] no-underline hover:underline"
                  >
                    Explore {current.title} &rarr;
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

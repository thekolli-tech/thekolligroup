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
      aria-label="THEKOLLI GROUP Technology Overview"
      className="relative overflow-hidden border-b border-[#DCE2F2] bg-[#FFFFFF] py-14 lg:py-24"
    >
      {/* Clean Liquid-Glass Ambient Sky Glow (Ice Blue & Warm Gold) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[6%] h-96 w-96 rounded-full bg-[#DBEAFE]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-80px] left-[42%] h-72 w-72 rounded-full bg-[#FEF3C7]/55 blur-3xl"
      />

      <div className="tk-wrap relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Editorial Headline & Positioning */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <span className="tk-pill text-xs font-mono-tech uppercase tracking-widest text-[#9E1B24] !min-h-[34px] !px-4">
            {siteConfig.legalName} &middot; {siteConfig.positioning}
          </span>

          <h1 className="mt-6 font-display text-[clamp(3rem,6.5vw,5.4rem)] font-bold leading-[0.97] tracking-[-0.035em] text-[#0B1120]">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-[#475569] sm:text-xl">
            {siteConfig.heroSupportingCopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href="#ecosystem" className="tk-pill verm big">
              Explore Divisions &rarr;
            </Link>
            <Link
              href="/contact"
              className="tk-pill big"
            >
              Start a Conversation &rarr;
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Liquid Glass Architecture & Division Prism */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="tk-liquid-glass rounded-[28px] p-7 sm:p-8">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#DCE2F2] pb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#475569]">
                Core Architecture
              </span>
              <span className="font-mono-tech text-[11px] font-semibold text-[#9E1B24]">
                0{activeIdx + 1} / 03
              </span>
            </div>

            {/* Transparent Gold & Crimson K Logo */}
            <div className="my-7 flex items-center justify-center">
              <BrandLogo
                className="w-32 sm:w-36"
                priority
                showTechnologies
                technologiesLayout="stacked"
              />
            </div>

            {/* Smooth Interactive Division Switcher */}
            <div
              role="tablist"
              aria-label="Core Divisions"
              className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[#DCE2F2] bg-[#F4F6FB] p-1.5"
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
                        ? "bg-[#0B1120] text-[#FFFFFF] shadow-sm"
                        : "text-[#475569] hover:text-[#0B1120]"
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
                  <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                    {current.title}
                  </h2>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#475569]">
                    {current.description}
                  </p>
                  <Link
                    href={current.href}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium uppercase tracking-wider text-[#9E1B24] no-underline hover:underline"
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

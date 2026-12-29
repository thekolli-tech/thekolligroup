"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { divisionsData } from "@/config/capabilities";
import { siteConfig } from "@/config/site";
import { GlassSurface } from "@/components/ui/GlassSurface";

export function ProductShowcaseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = divisionsData[activeIdx];

  return (
    <section
      id="ecosystem"
      aria-label="THEKOLLI GROUP Technology Divisions and Platforms"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[10%] h-80 w-80 rounded-full bg-[#D4A359]/12 blur-[100px]"
      />

      <div className="tk-wrap relative z-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Technology Capabilities</p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,5vw,4.2rem)] font-semibold text-[#F5F5F7]">
              Three core divisions. One engineering standard.
            </h2>
          </div>
          <Link href="/services" className="tk-pill self-start md:self-auto">
            Explore 14+ Services &rarr;
          </Link>
        </div>

        {/* Interactive Split Liquid Glass Division Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Selector List with Shared LayoutId Glass Highlight */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {divisionsData.map((division, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={division.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="relative rounded-2xl p-6 text-left transition-colors cursor-pointer"
                >
                  {active && (
                    <motion.div
                      layoutId="activeDivisionGlass"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="tk-liquid-glass-dark absolute inset-0 rounded-2xl"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                        DIVISION {division.index}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F5F7]">
                        {division.title}
                      </h3>
                    </div>
                    <span
                      className={`font-mono-tech text-sm transition-transform duration-300 ${
                        active ? "translate-x-1 text-[#E8C68A]" : "text-[#A1A1AA]"
                      }`}
                    >
                      &rarr;
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Animated Liquid Glass Detail Panel */}
          <div className="lg:col-span-7">
            <GlassSurface className="h-full rounded-[28px] p-8 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
                        {current.index} &middot; Core Practice
                      </span>
                      <span className="font-mono-tech text-xs text-[#A1A1AA]">
                        {current.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-3xl font-semibold text-[#F5F5F7] sm:text-4xl">
                      {current.title}
                    </h3>
                    <p className="mt-4 font-body text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                      {current.description}
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {current.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#09090B]/55 px-4 py-3 font-mono-tech text-xs text-[#E4E4E7]"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4A359]" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono-tech text-xs text-[#A1A1AA]">
                      Architecture &amp; Delivery
                    </span>
                    <Link
                      href={current.href}
                      className="tk-pill !min-h-[40px] !px-5 !text-xs"
                    >
                      Explore {current.title} &rarr;
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </GlassSurface>
          </div>
        </div>

        {/* Proprietary Platforms Liquid Gold Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <GlassSurface variant="gold" className="rounded-[32px] p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full border border-[#D4A359]/40 bg-[#D4A359]/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-[#E8C68A]">
                  Proprietary Platforms &middot; {siteConfig.products.status}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                  {siteConfig.products.headline}
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-[#A1A1AA]">
                  {siteConfig.products.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link href="/products" className="tk-pill verm big">
                  View Product Roadmap &rarr;
                </Link>
              </div>
            </div>
          </GlassSurface>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { disciplinesData } from "@/config/capabilities";

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = disciplinesData[activeIndex];

  return (
    <section
      id="capabilities"
      aria-label="Capabilities"
      className="bg-[#D9B99B] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="tk-eyebrow">Capabilities</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold text-[#342722]">
              Five disciplines, one weave.
            </h2>
          </div>
          <Link href="/services" className="tk-pill verm self-start md:self-auto">
            View all 13 services &rarr;
          </Link>
        </div>

        {/* Smooth Liquid Glass Discipline Explorer (Works identically on desktop & mobile) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Tab Selector */}
          <div
            role="tablist"
            aria-label="Engineering Disciplines"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {disciplinesData.map((item, idx) => {
              const isOn = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full rounded-2xl px-6 py-4 text-left transition-all duration-300 cursor-pointer ${
                    isOn
                      ? "bg-[#342722] text-[#F8F4EC] shadow-lg"
                      : "tk-liquid-glass text-[#342722]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-bold">
                      {item.index} &middot; {item.title}
                    </span>
                    <span
                      className={`font-mono-tech text-xs ${
                        isOn ? "text-[#C5963E]" : "text-[#A52E27]"
                      }`}
                    >
                      {isOn ? "Active" : "View"}
                    </span>
                  </div>
                  <p
                    className={`mt-1 font-body text-sm ${
                      isOn ? "text-[#D9B99B]" : "text-[#5C4B44]"
                    }`}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Liquid Glass Detail Panel */}
          <div className="lg:col-span-7">
            <div className="tk-liquid-glass flex h-full flex-col justify-between rounded-[28px] p-8 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between border-b border-[#342722]/10 pb-4">
                    <span className="font-mono-tech text-xs uppercase tracking-widest text-[#A52E27]">
                      Discipline {current.index}
                    </span>
                    <span className="font-mono-tech text-xs text-[#5C4B44]">
                      {current.shortLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-bold text-[#342722]">
                    {current.title}
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs text-[#8E1B22]">
                    {current.summary}
                  </p>
                  <p className="mt-5 font-body text-base leading-relaxed text-[#5C4B44]">
                    {current.description}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {current.focusAreas.map((area) => (
                      <div
                        key={area}
                        className="rounded-xl border border-[#342722]/12 bg-[#F8F4EC]/75 px-4 py-3 font-body text-sm font-medium text-[#342722]"
                      >
                        {area}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#342722]/10 pt-6">
                <span className="font-mono-tech text-xs text-[#5C4B44]">
                  13 specialized service offerings
                </span>
                <Link href="/services" className="tk-pill verm">
                  Explore Services &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

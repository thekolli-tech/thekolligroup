"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { disciplinesData } from "@/config/capabilities";

function DisciplineMotif({ patternClass, active }: { patternClass: string; active: boolean }) {
  const stroke = active ? "#C5963E" : "#8E1B22";
  const muted = active ? "rgba(248,244,236,0.22)" : "rgba(52,39,34,0.18)";

  switch (patternClass) {
    case "p0":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="28" height="6" rx="2" stroke={stroke} strokeWidth="1.5" />
          <rect x="4" y="15" width="20" height="6" rx="2" stroke={muted} strokeWidth="1.5" />
          <rect x="4" y="24" width="28" height="6" rx="2" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "p1":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="12" stroke={muted} strokeWidth="1.5" />
          <circle cx="18" cy="18" r="5" stroke={stroke} strokeWidth="1.5" />
          <path d="M18 3v6M18 27v6M3 18h6M27 18h6" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "p2":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M18 4L30 9v9c0 7.5-5.1 12.6-12 14-6.9-1.4-12-6.5-12-14V9l12-5z"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <circle cx="18" cy="17" r="3.5" stroke={muted} strokeWidth="1.5" />
        </svg>
      );
    case "p3":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="14" cy="18" r="9" stroke={stroke} strokeWidth="1.5" />
          <circle cx="22" cy="18" r="9" stroke={muted} strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <polygon points="18,4 32,18 18,32 4,18" stroke={stroke} strokeWidth="1.5" />
          <circle cx="18" cy="18" r="4" stroke={muted} strokeWidth="1.5" />
        </svg>
      );
  }
}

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
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Capabilities</p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.02] text-[#342722]">
            Five disciplines, one weave.
          </h2>
          <p className="mt-3 font-body text-base text-[#5C4B44] md:text-lg">
            Select any blade to unfold how our engineering, intelligence, security, and advisory practices interlock.
          </p>
        </div>

        {/* Desktop: Horizontal Kinetic Accordion Weave */}
        <div
          role="tablist"
          aria-label="Engineering Disciplines"
          className="mt-12 hidden lg:flex lg:h-[500px] lg:gap-3"
        >
          {disciplinesData.map((item, idx) => {
            const isOn = idx === activeIndex;
            return (
              <div
                key={item.id}
                role="tab"
                aria-selected={isOn}
                tabIndex={0}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`relative flex overflow-hidden rounded-[28px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOn
                    ? "flex-[4.5] bg-[#342722] text-[#F8F4EC] shadow-2xl"
                    : "tk-liquid-glass w-[86px] flex-none cursor-pointer text-[#342722] hover:w-[102px]"
                }`}
              >
                {!isOn ? (
                  /* Collapsed Vertical Architectural Spine */
                  <div className="flex h-full w-full flex-col items-center justify-between py-7 px-3">
                    <div className="flex flex-col items-center gap-2">
                      <span className="font-mono-tech text-xs font-medium text-[#8E1B22]">
                        {item.index}
                      </span>
                      <span className="h-5 w-px bg-[#342722]/20" />
                    </div>

                    <span
                      className="font-display text-lg font-bold tracking-tight text-[#342722] whitespace-nowrap"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {item.shortLabel}
                    </span>

                    <DisciplineMotif patternClass={item.patternClass} active={false} />
                  </div>
                ) : (
                  /* Expanded Active Discipline Stage */
                  <div className="flex h-full w-full flex-col justify-between p-9 xl:p-11">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#F8F4EC]/12 pb-4">
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C5963E]">
                            Discipline {item.index}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-[#C5963E]" />
                          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D9B99B]">
                            {item.shortLabel}
                          </span>
                        </div>
                        <DisciplineMotif patternClass={item.patternClass} active={true} />
                      </div>

                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <h3 className="mt-7 font-display text-4xl font-bold leading-tight text-[#F8F4EC]">
                          {item.title}
                        </h3>
                        <p className="mt-2 font-mono-tech text-xs text-[#C5963E]">
                          {item.summary}
                        </p>
                        <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-[#D9B99B]">
                          {item.description}
                        </p>

                        <div className="mt-7 grid grid-cols-2 gap-3">
                          {item.focusAreas.map((area, areaIdx) => (
                            <div
                              key={area}
                              className="flex items-center gap-3 rounded-xl border border-[#F8F4EC]/12 bg-[#F8F4EC]/6 px-4 py-3 font-body text-sm font-medium text-[#F8F4EC]"
                            >
                              <span className="font-mono-tech text-[11px] text-[#C5963E]">
                                0{areaIdx + 1}
                              </span>
                              <span>{area}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F8F4EC]/12 pt-5">
                      <span className="font-mono-tech text-xs text-[#D9B99B]/80">
                        Specialized technology services
                      </span>
                      <Link href="/services" className="tk-pill verm">
                        Explore Services &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Compact Pill Rail + Liquid Glass Dark Stage */}
        <div className="mt-10 lg:hidden">
          <div
            role="tablist"
            aria-label="Engineering Disciplines"
            className="flex flex-wrap gap-2"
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
                  className={`rounded-full px-4 py-2 font-mono-tech text-xs transition-all cursor-pointer ${
                    isOn
                      ? "bg-[#342722] text-[#F8F4EC] shadow-md"
                      : "tk-liquid-glass text-[#342722]"
                  }`}
                >
                  {item.index} &middot; {item.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[28px] bg-[#342722] p-6 text-[#F8F4EC] shadow-xl sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center justify-between border-b border-[#F8F4EC]/12 pb-4">
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C5963E]">
                    Discipline {current.index} &middot; {current.shortLabel}
                  </span>
                  <DisciplineMotif patternClass={current.patternClass} active={true} />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8F4EC] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-2 font-mono-tech text-xs text-[#C5963E]">
                  {current.summary}
                </p>
                <p className="mt-4 font-body text-sm leading-relaxed text-[#D9B99B] sm:text-base">
                  {current.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {current.focusAreas.map((area, areaIdx) => (
                    <div
                      key={area}
                      className="flex items-center gap-3 rounded-xl border border-[#F8F4EC]/12 bg-[#F8F4EC]/6 px-4 py-3 font-body text-sm text-[#F8F4EC]"
                    >
                      <span className="font-mono-tech text-[11px] text-[#C5963E]">
                        0{areaIdx + 1}
                      </span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F8F4EC]/12 pt-5">
              <span className="font-mono-tech text-xs text-[#D9B99B]/80">
                Specialized technology services
              </span>
              <Link href="/services" className="tk-pill verm">
                Explore Services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { GlassSurface, LiquidAmbientCanvas } from "@/components/ui/GlassSurface";

const FOUNDER_PRINCIPLES = [
  {
    id: "craft",
    index: "01",
    label: "Craft Over Noise",
    quote:
      "Great technology does not shout for attention. It earns trust quietly—through clarity, reliability, and care in every detail.",
    note: "To every builder reading this: take pride in the invisible layers. What you engineer with patience today becomes the foundation someone else relies on tomorrow.",
  },
  {
    id: "courage",
    index: "02",
    label: "Build Without Permission",
    quote:
      "Every meaningful venture begins with someone who decided not to wait for ideal conditions—and started shaping the future with what they had.",
    note: "Whether you are a founder sketching your first system or an enterprise leader reimagining your stack, progress belongs to those who commit and ship.",
  },
  {
    id: "continuity",
    index: "03",
    label: "Compounding Impact",
    quote:
      "True innovation is measured years after launch—by how many people it empowers, how much friction it removes, and how gracefully it endures.",
    note: "At THEKOLLI GROUP, we build software, AI, and security systems meant to multiply human ambition across borders and time zones.",
  },
];

export function FounderSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FOUNDER_PRINCIPLES[activeIdx];

  return (
    <section
      id="founder"
      aria-label="Founder Note and Manifesto"
      className="relative my-20 overflow-hidden rounded-[32px]"
    >
      <LiquidAmbientCanvas />

      <GlassSurface variant="gold" className="rounded-[32px] p-8 sm:p-12 lg:p-16">
        {/* Top Architectural Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
          <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#D4A359]">
            A Note From The Founder &middot; For Builders &amp; Dreamers
          </span>
          <span className="font-mono-tech text-xs text-[#A1A1AA]">
            THEKOLLI GROUP
          </span>
        </div>

        {/* Main Asymmetric Manifesto */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Opening Pull-Quote & Founder Signature (5 cols) */}
          <div className="lg:col-span-5">
            <p className="font-display text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#F5F5F7]">
              &ldquo;Build what you wish existed&mdash;and engineer it to outlast the moment.&rdquo;
            </p>

            <div className="mt-8 flex items-center gap-4 border-t border-white/12 pt-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4A359]/45 bg-[#D4A359]/15 font-display text-lg font-bold text-[#E8C68A]">
                CK
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                  Charan Teja Kolli
                </h2>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D4A359]">
                  Founder &amp; CEO &middot; THEKOLLI GROUP
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="tk-pill verm">
                Build With Us &rarr;
              </Link>
              <Link href="/why-us" className="tk-pill">
                Why THEKOLLI &rarr;
              </Link>
            </div>
          </div>

          {/* Right Column: Motivating Letter + Interactive Principles (7 cols) */}
          <div className="lg:col-span-7">
            <div className="space-y-4 font-body text-base leading-relaxed text-[#E4E4E7] sm:text-lg">
              <p>
                Technology is at its best when it expands what people can achieve—turning complex ambitions into tools anyone can trust, operate, and grow with.
              </p>
              <p className="text-[#A1A1AA]">
                If you are visiting with an idea, a hard engineering problem, or the drive to create something original: do not wait for certainty. Start with clarity, surround yourself with people who care deeply about their craft, and keep building.
              </p>
            </div>

            {/* Interactive Principle Selector */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#09090B]/65 p-5 sm:p-6">
              <div
                role="tablist"
                aria-label="Founder Principles"
                className="flex flex-wrap gap-2 border-b border-white/10 pb-4"
              >
                {FOUNDER_PRINCIPLES.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIdx(idx)}
                      className={`rounded-full px-4 py-1.5 font-mono-tech text-xs transition-all cursor-pointer ${
                        active
                          ? "bg-[#D4A359] font-semibold text-[#09090B]"
                          : "border border-white/12 text-[#A1A1AA] hover:text-[#F5F5F7]"
                      }`}
                    >
                      {item.index} &middot; {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 min-h-[108px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="font-display text-xl font-medium leading-snug text-[#F5F5F7]">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                    <p className="mt-3 font-body text-sm leading-relaxed text-[#A1A1AA]">
                      {current.note}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </GlassSurface>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { disciplinesData } from "@/config/capabilities";

/**
 * Generates an SVG horizontal jigsaw edge from (x1, y) to (x2, y).
 * Positive `depth` protrudes downward (+y); negative protrudes upward (-y).
 */
function hTab(x1: number, x2: number, y: number, depth: number): string {
  const dir = x2 > x1 ? 1 : -1;
  const mx = (x1 + x2) / 2;
  const n = 13 * dir;
  const b = 22 * dir;
  return [
    `L ${mx - n} ${y}`,
    `C ${mx - n + 3 * dir} ${y + depth * 0.35}, ${mx - b} ${y + depth * 0.22}, ${mx - b} ${y + depth * 0.66}`,
    `C ${mx - b} ${y + depth * 1.08}, ${mx + b} ${y + depth * 1.08}, ${mx + b} ${y + depth * 0.66}`,
    `C ${mx + b} ${y + depth * 0.22}, ${mx + n - 3 * dir} ${y + depth * 0.35}, ${mx + n} ${y}`,
    `L ${x2} ${y}`,
  ].join(" ");
}

/**
 * Generates an SVG vertical jigsaw edge from (x, y1) to (x, y2).
 * Positive `depth` protrudes right (+x); negative protrudes left (-x).
 */
function vTab(x: number, y1: number, y2: number, depth: number): string {
  const dir = y2 > y1 ? 1 : -1;
  const my = (y1 + y2) / 2;
  const n = 13 * dir;
  const b = 22 * dir;
  return [
    `L ${x} ${my - n}`,
    `C ${x + depth * 0.35} ${my - n + 3 * dir}, ${x + depth * 0.22} ${my - b}, ${x + depth * 0.66} ${my - b}`,
    `C ${x + depth * 1.08} ${my - b}, ${x + depth * 1.08} ${my + b}, ${x + depth * 0.66} ${my + b}`,
    `C ${x + depth * 0.22} ${my + b}, ${x + depth * 0.35} ${my + n - 3 * dir}, ${x} ${my + n}`,
    `L ${x} ${y2}`,
  ].join(" ");
}

const R = 24; // Outer puzzle board corner radius
const D = 22; // Jigsaw tab depth

const PUZZLE_PIECES = [
  {
    // 01: Top-Left (0..240, 0..170)
    path: [
      `M ${R} 0`,
      `L 240 0`,
      vTab(240, 0, 170, D),
      hTab(240, 0, 170, D),
      `L 0 ${R}`,
      `Q 0 0 ${R} 0 Z`,
    ].join(" "),
    cx: 112,
    cy: 85,
    origin: "112px 85px",
  },
  {
    // 02: Top-Right (240..480, 0..170)
    path: [
      `M 240 0`,
      `L ${480 - R} 0`,
      `Q 480 0 480 ${R}`,
      `L 480 170`,
      hTab(480, 240, 170, D),
      vTab(240, 170, 0, D),
      `Z`,
    ].join(" "),
    cx: 368,
    cy: 85,
    origin: "368px 85px",
  },
  {
    // 03: Mid-Left (0..240, 170..340)
    path: [
      `M 0 170`,
      hTab(0, 240, 170, D),
      vTab(240, 170, 340, D),
      hTab(240, 0, 340, D),
      `Z`,
    ].join(" "),
    cx: 112,
    cy: 262,
    origin: "112px 262px",
  },
  {
    // 04: Mid-Right (240..480, 170..340)
    path: [
      `M 240 170`,
      hTab(240, 480, 170, D),
      `L 480 340`,
      hTab(480, 240, 340, D),
      vTab(240, 340, 170, D),
      `Z`,
    ].join(" "),
    cx: 368,
    cy: 262,
    origin: "368px 262px",
  },
  {
    // 05: Bottom-Full (0..480, 340..510)
    path: [
      `M 0 340`,
      hTab(0, 240, 340, D),
      hTab(240, 480, 340, D),
      `L 480 ${510 - R}`,
      `Q 480 510 ${480 - R} 510`,
      `L ${R} 510`,
      `Q 0 510 0 ${510 - R}`,
      `Z`,
    ].join(" "),
    cx: 240,
    cy: 432,
    origin: "240px 432px",
  },
];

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

  // Paint inactive puzzle pieces first, then the active piece on top
  const renderOrder = [
    ...disciplinesData.map((d, i) => ({ d, i })).filter(({ i }) => i !== activeIndex),
    { d: disciplinesData[activeIndex], i: activeIndex },
  ];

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
            Select any puzzle piece to inspect how our engineering, intelligence, security, and advisory practices interlock.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive 5-Piece Interlocking Jigsaw Puzzle */}
          <div className="lg:col-span-5">
            <svg
              viewBox="-6 -6 492 522"
              role="tablist"
              aria-label="Engineering Disciplines Puzzle"
              className="mx-auto w-full max-w-[460px] overflow-visible select-none"
            >
              {renderOrder.map(({ d, i }) => {
                const geom = PUZZLE_PIECES[i];
                const isOn = i === activeIndex;
                return (
                  <g
                    key={d.id}
                    role="tab"
                    aria-selected={isOn}
                    aria-label={`${d.index} ${d.title}`}
                    tabIndex={0}
                    onClick={() => setActiveIndex(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(i);
                      }
                    }}
                    style={{
                      transformOrigin: geom.origin,
                      transform: isOn ? "translateY(-4px) scale(1.025)" : "translateY(0) scale(1)",
                      transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    <path
                      d={geom.path}
                      fill={isOn ? "#342722" : "#F8F4EC"}
                      fillOpacity={isOn ? 1 : 0.9}
                      stroke={isOn ? "#C5963E" : "#D9B99B"}
                      strokeWidth={isOn ? 3.5 : 5}
                      strokeLinejoin="round"
                    />
                    <text
                      x={geom.cx}
                      y={geom.cy - 18}
                      textAnchor="middle"
                      fill={isOn ? "#C5963E" : "#8E1B22"}
                      fontSize="12"
                      fontFamily="var(--font-mono-tech), monospace"
                      letterSpacing="2"
                    >
                      {d.index}
                    </text>
                    <text
                      x={geom.cx}
                      y={geom.cy + 10}
                      textAnchor="middle"
                      fill={isOn ? "#F8F4EC" : "#342722"}
                      fontSize={i === 4 ? "20" : "18"}
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      {i === 4 ? "IT Consulting & Business" : d.shortLabel}
                    </text>
                    <text
                      x={geom.cx}
                      y={geom.cy + 32}
                      textAnchor="middle"
                      fill={isOn ? "#D9B99B" : "#5C4B44"}
                      fontSize="11"
                      fontFamily="var(--font-mono-tech), monospace"
                    >
                      {isOn ? "Selected Piece" : "Click to inspect"}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Puzzle Piece Detail Stage */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#342722] p-7 text-[#F8F4EC] shadow-2xl sm:p-9 lg:p-11">
              <div className="flex items-center justify-between border-b border-[#F8F4EC]/12 pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C5963E]">
                    Piece {current.index}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#C5963E]" />
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D9B99B]">
                    {current.shortLabel}
                  </span>
                </div>
                <DisciplineMotif patternClass={current.patternClass} active={true} />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="mt-7 font-display text-3xl font-bold leading-tight text-[#F8F4EC] sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs text-[#C5963E]">
                    {current.summary}
                  </p>
                  <p className="mt-5 font-body text-base leading-relaxed text-[#D9B99B]">
                    {current.description}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {current.focusAreas.map((area, areaIdx) => (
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
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F8F4EC]/12 pt-6">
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
      </div>
    </section>
  );
}

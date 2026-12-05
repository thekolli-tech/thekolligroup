"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { disciplinesData } from "@/config/capabilities";

const CX = 250;
const CY = 250;
const R_INNER = 84;
const R_OUTER = 204;
const R_TEXT = 146;
const GAP_DEG = 3.2;

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function polar(r: number, deg: number): { x: number; y: number } {
  const rad = toRad(deg);
  return {
    x: Number((CX + r * Math.cos(rad)).toFixed(2)),
    y: Number((CY + r * Math.sin(rad)).toFixed(2)),
  };
}

/**
 * Builds an annular sector path with an interlocking step notch on the leading edge
 * and a matching tab on the trailing edge so the 5 sectors visibly lock together.
 */
function buildSectorPath(startDeg: number, endDeg: number): string {
  const a1 = startDeg + GAP_DEG / 2;
  const a2 = endDeg - GAP_DEG / 2;
  const rMid = (R_INNER + R_OUTER) / 2;
  const tabDeg = 5.5;

  const pOuterStart = polar(R_OUTER, a1);
  const pOuterEnd = polar(R_OUTER, a2);

  // Trailing edge (a2) steps outward (+tabDeg) in the middle band
  const pTrailMidOut = polar(rMid + 14, a2);
  const pTrailTabOut = polar(rMid + 14, a2 + tabDeg);
  const pTrailTabIn = polar(rMid - 14, a2 + tabDeg);
  const pTrailMidIn = polar(rMid - 14, a2);

  const pInnerEnd = polar(R_INNER, a2);
  const pInnerStart = polar(R_INNER, a1);

  // Leading edge (a1) steps inward (+tabDeg) to receive the previous sector's tab
  const pLeadMidIn = polar(rMid - 14, a1);
  const pLeadNotchIn = polar(rMid - 14, a1 + tabDeg);
  const pLeadNotchOut = polar(rMid + 14, a1 + tabDeg);
  const pLeadMidOut = polar(rMid + 14, a1);

  return [
    `M ${pOuterStart.x} ${pOuterStart.y}`,
    `A ${R_OUTER} ${R_OUTER} 0 0 1 ${pOuterEnd.x} ${pOuterEnd.y}`,
    `L ${pTrailMidOut.x} ${pTrailMidOut.y}`,
    `L ${pTrailTabOut.x} ${pTrailTabOut.y}`,
    `L ${pTrailTabIn.x} ${pTrailTabIn.y}`,
    `L ${pTrailMidIn.x} ${pTrailMidIn.y}`,
    `L ${pInnerEnd.x} ${pInnerEnd.y}`,
    `A ${R_INNER} ${R_INNER} 0 0 0 ${pInnerStart.x} ${pInnerStart.y}`,
    `L ${pLeadMidIn.x} ${pLeadMidIn.y}`,
    `L ${pLeadNotchIn.x} ${pLeadNotchIn.y}`,
    `L ${pLeadNotchOut.x} ${pLeadNotchOut.y}`,
    `L ${pLeadMidOut.x} ${pLeadMidOut.y}`,
    "Z",
  ].join(" ");
}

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

  // 5 radial sectors, 72 deg each, starting with 01 centered at top (-90 deg)
  const sectors = disciplinesData.map((d, i) => {
    const centerDeg = -90 + i * 72;
    const startDeg = centerDeg - 36;
    const endDeg = centerDeg + 36;
    const textPos = polar(R_TEXT, centerDeg);
    const rad = toRad(centerDeg);
    const offsetX = Number((Math.cos(rad) * 11).toFixed(2));
    const offsetY = Number((Math.sin(rad) * 11).toFixed(2));
    return {
      d,
      i,
      centerDeg,
      path: buildSectorPath(startDeg, endDeg),
      textPos,
      offsetX,
      offsetY,
    };
  });

  // Paint inactive sectors first, active sector on top
  const renderOrder = [
    ...sectors.filter((s) => s.i !== activeIndex),
    sectors[activeIndex],
  ];

  // Precision degree ticks around the outer perimeter (every 12 degrees = 30 ticks)
  const ticks = Array.from({ length: 30 }, (_, idx) => {
    const deg = idx * 12;
    const isMajor = idx % 6 === 0;
    const p1 = polar(isMajor ? 216 : 220, deg);
    const p2 = polar(228, deg);
    return { idx, p1, p2, isMajor };
  });

  return (
    <section
      id="capabilities"
      aria-label="Capabilities"
      className="bg-[#D9B99B] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Service Capabilities</p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.02] text-[#342722]">
            Five capabilities, one weave.
          </h2>
          <p className="mt-3 font-body text-base text-[#5C4B44] md:text-lg">
            Rotate through the architectural dial to inspect how our engineering, intelligence, security, and advisory practices interlock across our three divisions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive 5-Sector Architectural Astrolabe Dial */}
          <div className="lg:col-span-5">
            <svg
              viewBox="0 0 500 500"
              role="tablist"
              aria-label="Engineering Capabilities Dial"
              className="mx-auto w-full max-w-[440px] select-none overflow-visible"
            >
              {/* Outer Architectural Calibration Ring */}
              <circle
                cx={CX}
                cy={CY}
                r={228}
                fill="none"
                stroke="#342722"
                strokeOpacity="0.16"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              {ticks.map((t) => (
                <line
                  key={t.idx}
                  x1={t.p1.x}
                  y1={t.p1.y}
                  x2={t.p2.x}
                  y2={t.p2.y}
                  stroke={t.isMajor ? "#8E1B22" : "#342722"}
                  strokeOpacity={t.isMajor ? 0.55 : 0.22}
                  strokeWidth={t.isMajor ? 1.5 : 1}
                />
              ))}

              {/* 5 Interlocking Radial Sectors */}
              {renderOrder.map((s) => {
                const isOn = s.i === activeIndex;
                return (
                  <g
                    key={s.d.id}
                    role="tab"
                    aria-selected={isOn}
                    aria-label={`${s.d.index} ${s.d.title}`}
                    tabIndex={0}
                    onClick={() => setActiveIndex(s.i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(s.i);
                      }
                    }}
                    style={{
                      transform: isOn
                        ? `translate(${s.offsetX}px, ${s.offsetY}px)`
                        : "translate(0px, 0px)",
                      transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    <path
                      d={s.path}
                      fill={isOn ? "#342722" : "#F8F4EC"}
                      fillOpacity={isOn ? 1 : 0.92}
                      stroke={isOn ? "#C5963E" : "#342722"}
                      strokeOpacity={isOn ? 1 : 0.16}
                      strokeWidth={isOn ? 2.5 : 1.2}
                      strokeLinejoin="round"
                    />
                    <text
                      x={s.textPos.x}
                      y={s.textPos.y - 7}
                      textAnchor="middle"
                      fill={isOn ? "#C5963E" : "#8E1B22"}
                      fontSize="11"
                      fontFamily="var(--font-mono-tech), monospace"
                      letterSpacing="1.8"
                    >
                      {s.d.index}
                    </text>
                    <text
                      x={s.textPos.x}
                      y={s.textPos.y + 13}
                      textAnchor="middle"
                      fill={isOn ? "#F8F4EC" : "#342722"}
                      fontSize="15"
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      {s.d.shortLabel}
                    </text>
                  </g>
                );
              })}

              {/* Central Architectural Core Hub */}
              <circle
                cx={CX}
                cy={CY}
                r={68}
                fill="#342722"
                stroke="#C5963E"
                strokeWidth="2"
              />
              <circle
                cx={CX}
                cy={CY}
                r={58}
                fill="none"
                stroke="#F8F4EC"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
              <text
                x={CX}
                y={CY - 12}
                textAnchor="middle"
                fill="#C5963E"
                fontSize="10"
                fontFamily="var(--font-mono-tech), monospace"
                letterSpacing="2.4"
              >
                ACTIVE
              </text>
              <text
                x={CX}
                y={CY + 14}
                textAnchor="middle"
                fill="#F8F4EC"
                fontSize="22"
                fontWeight="700"
                fontFamily="var(--font-display), sans-serif"
              >
                {current.index} / 05
              </text>
              <text
                x={CX}
                y={CY + 32}
                textAnchor="middle"
                fill="#D9B99B"
                fontSize="9.5"
                fontFamily="var(--font-mono-tech), monospace"
                letterSpacing="1.5"
              >
                {current.shortLabel.toUpperCase()}
              </text>
            </svg>
          </div>

          {/* Active Capability Detail Stage */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#342722] p-7 text-[#F8F4EC] shadow-2xl sm:p-9 lg:p-11">
              <div className="flex items-center justify-between border-b border-[#F8F4EC]/12 pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C5963E]">
                    Capability {current.index}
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

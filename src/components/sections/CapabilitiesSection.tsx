"use client";

import React, { useState } from "react";
import Link from "next/link";
import { disciplinesData } from "@/config/capabilities";

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="capabilities"
      aria-label="Capabilities"
      className="bg-[var(--bg2)] py-24 lg:py-32"
    >
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-bold">
            Five disciplines, one weave.
          </h2>
          <Link href="/services" className="tk-pill self-start md:self-auto">
            Explore services &rarr;
          </Link>
        </div>

        {/* Five-Discipline Woven Accordion */}
        <div className="cap" role="tablist" aria-label="Engineering Disciplines">
          {disciplinesData.map((item, idx) => {
            const isOn = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isOn}
                aria-expanded={isOn}
                onClick={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onMouseEnter={() => {
                  if (
                    typeof window !== "undefined" &&
                    window.matchMedia("(hover: hover)").matches
                  ) {
                    setActiveIndex(idx);
                  }
                }}
                className={`pn ${item.patternClass} ${isOn ? "on" : ""}`}
              >
                <div className="bg" aria-hidden="true" />
                <span className="tt">{item.title}</span>
                <div className="ds">
                  <p className="font-body text-base font-medium text-[#342722]">
                    {item.summary}
                  </p>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#342722]/85">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

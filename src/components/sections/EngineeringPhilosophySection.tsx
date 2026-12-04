import React from "react";
import { engineeringStations } from "@/config/philosophy";

export function EngineeringPhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-label="Engineering Principles"
      className="border-b border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="max-w-2xl">
          <p className="tk-eyebrow">Engineering Approach</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-bold text-[#342722]">
            How we engineer.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringStations.map((station) => (
            <div
              key={station.number}
              className="border-t-2 border-[#8E1B22] pt-5"
            >
              <span className="font-mono-tech text-xs text-[#C5963E]">
                {station.number}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#342722]">
                {station.title}
              </h3>
              <p className="mt-2 font-body text-sm font-medium text-[#342722]">
                {station.summary}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-[#5C4B44]">
                {station.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

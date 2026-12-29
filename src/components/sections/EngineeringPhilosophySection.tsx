"use client";

import React from "react";
import { motion } from "framer-motion";
import { engineeringStations } from "@/config/philosophy";

export function EngineeringPhilosophySection() {
  return (
    <section
      id="innovation"
      aria-label="Innovation and Engineering Philosophy"
      className="border-b border-[#DCE2F2] bg-[#F4F6FB] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="max-w-2xl">
          <p className="tk-eyebrow">Innovation &amp; Approach</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold text-[#0B1120]">
            How we engineer.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringStations.map((station, idx) => (
            <motion.div
              key={station.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="tk-liquid-glass rounded-3xl p-7"
            >
              <span className="font-mono-tech text-xs font-semibold text-[#9E1B24]">
                {station.number}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#0B1120]">
                {station.title}
              </h3>
              <p className="mt-3 font-body text-sm font-medium text-[#0B1120]">
                {station.summary}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-[#475569]">
                {station.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

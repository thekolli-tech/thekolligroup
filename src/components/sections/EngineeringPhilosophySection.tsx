"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { engineeringStations } from "@/config/philosophy";
import { GlassSurface } from "@/components/ui/GlassSurface";

export function EngineeringPhilosophySection() {
  return (
    <section
      id="innovation"
      aria-label="Innovation and Engineering Philosophy"
      className="border-b border-white/10 bg-[#111115] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Innovation &amp; Approach</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-semibold text-[#F5F5F7]">
              How we engineer.
            </h2>
          </div>
          <Link href="/engineering" className="tk-pill self-start md:self-auto">
            Engineering Standards &rarr;
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringStations.map((station, idx) => (
            <motion.div
              key={station.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <GlassSurface className="h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                  {station.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F5F7]">
                  {station.title}
                </h3>
                <p className="mt-3 font-body text-base font-medium text-[#E4E4E7]">
                  {station.summary}
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#A1A1AA]">
                  {station.detail}
                </p>
              </GlassSurface>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

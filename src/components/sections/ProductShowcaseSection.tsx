"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { divisionsData } from "@/config/capabilities";
import { siteConfig } from "@/config/site";

export function ProductShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="ecosystem"
      aria-label="THEKOLLI GROUP Technology Divisions and Platforms"
      className="border-b border-[#DCE2F2] bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Technology Capabilities</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold text-[#0B1120]">
              Three core divisions. One engineering standard.
            </h2>
          </div>
          <Link href="/services" className="tk-pill self-start md:self-auto">
            Explore All Services &rarr;
          </Link>
        </div>

        {/* 3 Core Technology Divisions */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {divisionsData.map((division, idx) => (
            <motion.div
              key={division.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={division.href}
                className="tk-liquid-glass group flex h-full flex-col justify-between rounded-[28px] p-8 no-underline transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#DCE2F2] pb-4">
                    <span className="font-mono-tech text-xs font-semibold text-[#9E1B24]">
                      DIVISION {division.index}
                    </span>
                    <span className="rounded-full border border-[#DCE2F2] bg-[#F4F6FB] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#475569]">
                      Core Practice
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[#0B1120] transition-colors group-hover:text-[#9E1B24]">
                    {division.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-[#475569]">
                    {division.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#DCE2F2] pt-4">
                  <span className="font-mono-tech text-xs text-[#475569]">
                    Architecture &amp; Delivery
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-[#9E1B24] transition-transform group-hover:translate-x-1">
                    Explore &rarr;
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Proprietary Platforms Banner */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="tk-liquid-glass-dark mt-8 rounded-[32px] p-8 text-[#FFFFFF] sm:p-10 lg:p-12"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-[#C99A3D]/40 bg-[#C99A3D]/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-[#FDE68A]">
                Proprietary Platforms &middot; {siteConfig.products.status}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#FFFFFF] sm:text-3xl">
                {siteConfig.products.headline}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {siteConfig.products.summary}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link href="/products" className="tk-pill verm big">
                View Product Roadmap &rarr;
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

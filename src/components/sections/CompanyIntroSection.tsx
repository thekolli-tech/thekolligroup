"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

const HYBRID_PILLARS = [
  {
    index: "01",
    label: "Proprietary Products",
    detail: "Developing original technology platforms engineered for long-term utility.",
  },
  {
    index: "02",
    label: "Technology Services",
    detail: "Delivering specialized software, AI, and security engineering for enterprises.",
  },
  {
    index: "03",
    label: "Global Market",
    detail: "Building resilient systems designed for international organizations.",
  },
];

export function CompanyIntroSection() {
  return (
    <section
      id="company"
      aria-label="Company Introduction and Hybrid Model"
      className="bg-[#F8F4EC] py-20 lg:py-24"
    >
      <div className="tk-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="tk-liquid-glass rounded-[32px] p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="tk-eyebrow">Who We Are &middot; Hybrid Model</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.03] text-[#342722]">
                Proprietary products and specialized technology services, built under one roof.
              </h2>
              <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-[#5C4B44] sm:text-lg">
                {siteConfig.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {HYBRID_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="rounded-2xl border border-[#342722]/10 bg-[#F8F4EC]/75 p-4"
                  >
                    <span className="font-mono-tech text-[11px] text-[#8E1B22]">
                      {pillar.index}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#342722]">
                      {pillar.label}
                    </h3>
                    <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5C4B44]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/about" className="tk-pill">
                  About THEKOLLI &rarr;
                </Link>
              </div>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <BrandLogo className="w-44 sm:w-52" showTechnologies technologiesLayout="stacked" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function CompanyIntroSection() {
  return (
    <section
      id="company"
      aria-label="Company Introduction"
      className="bg-[#F8F4EC] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="tk-liquid-glass rounded-[32px] p-8 sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="tk-eyebrow">Who We Are</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.8rem)] font-bold leading-[1.03] text-[#342722]">
                Technology, intelligence and creativity engineered for a changing world.
              </h2>
              <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-[#5C4B44] sm:text-lg">
                {siteConfig.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/about" className="tk-pill">
                  About THEKOLLI &rarr;
                </Link>
                <span className="font-mono-tech text-xs text-[#B77A50]">
                  {siteConfig.businessModel}
                </span>
              </div>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <BrandLogo className="w-48 sm:w-56" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

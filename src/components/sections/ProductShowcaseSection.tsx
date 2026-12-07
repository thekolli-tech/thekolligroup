"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { DomainKIcon } from "@/components/brand/DomainKIcon";

export function ProductShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="ecosystem"
      aria-label="THEKOLLI GROUP Brand Ecosystem"
      className="bg-[#B77A50] py-24 text-[#342722] lg:py-32"
    >
      <div className="tk-wrap">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#F8F4EC]">
            Our Brand Ecosystem
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-bold leading-[0.98] text-[#F8F4EC]">
            Independent brands, one architectural standard.
          </h2>
          <p className="mt-5 font-body text-lg leading-relaxed text-[#F8F4EC]/90">
            THEKOLLI GROUP builds and stewards distinct ventures—each operating with its own identity, craft, and dedicated digital experience.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Independent Brand 1: THEKOLLI TECH */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/products/technologies"
              className="group flex h-full flex-col justify-between rounded-[32px] border border-[#22D3EE]/30 bg-[#060B14] p-8 text-[#F1F5F9] shadow-2xl no-underline transition-transform duration-300 hover:-translate-y-1.5 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#22D3EE]/15 pb-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/brand/thekolli-technologies-logo.png"
                      alt="THEKOLLI Technologies"
                      width={120}
                      height={80}
                      className="h-10 w-auto object-contain"
                    />
                    <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#22D3EE]">
                      A THEKOLLI GROUP Product
                    </span>
                  </div>
                  <span className="rounded-full border border-[#22D3EE]/30 bg-[#0B1324] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#22D3EE]">
                    Technology
                  </span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
                  Software, AI &amp; Cybersecurity.
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-[#94A3B8]">
                  Precision enterprise platforms, applied artificial intelligence, and security-by-design systems built for global scale.
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[#22D3EE]/15 pt-5">
                <span className="font-mono-tech text-xs text-[#818CF8]">
                  Enter THEKOLLI TECH
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#22D3EE] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#060B14] transition-transform group-hover:translate-x-1">
                  Open Experience &rarr;
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Independent Brand 2: ARANYA */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/products/aranya"
              className="group flex h-full flex-col justify-between rounded-[32px] border border-[#1B3B2B]/20 bg-[#FAF6EE] p-8 text-[#1B3B2B] shadow-2xl no-underline transition-transform duration-300 hover:-translate-y-1.5 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1B3B2B]/15 pb-5">
                  <div className="flex items-center gap-3">
                    <DomainKIcon variant="aranya" className="h-10 w-10" />
                    <div>
                      <span className="block font-display text-sm font-bold tracking-[0.2em] text-[#1B3B2B]">
                        ARANYA
                      </span>
                      <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C26D4A]">
                        A THEKOLLI GROUP Product
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#1B3B2B]/20 bg-[#F1E9DA] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#1B3B2B]">
                    Botanical Care
                  </span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-bold text-[#1B3B2B] sm:text-4xl">
                  Rooted in Nature. Made for You.
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-[#465E4F]">
                  An Indian botanical beauty and personal care house uniting natural heritage with contemporary international luxury.
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[#1B3B2B]/15 pt-5">
                <span className="font-mono-tech text-xs text-[#4A7C59]">
                  Enter ARANYA
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#FAF6EE] transition-transform group-hover:translate-x-1">
                  Open Experience &rarr;
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

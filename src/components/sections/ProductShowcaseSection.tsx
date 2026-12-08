"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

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
          {/* Independent Brand 1: THEKOLLI TECHNOLOGIES */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/products/technologies"
              className="group flex h-full flex-col justify-between rounded-[32px] border border-[#00E5DF]/30 bg-[#000000] p-8 text-[#FFFFFF] shadow-2xl no-underline transition-transform duration-300 hover:-translate-y-1.5 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#00E5DF]/20 pb-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/brand/thekolli-technologies-logo.png"
                      alt="THEKOLLI Technologies"
                      width={56}
                      height={56}
                      className="h-11 w-11 object-contain"
                    />
                    <div>
                      <span className="block font-display text-sm font-bold tracking-[0.14em] text-[#FFFFFF]">
                        THEKOLLI TECHNOLOGIES
                      </span>
                      <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00E5DF]">
                        A THEKOLLI GROUP Product
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#00E5DF]/35 bg-[#0A0A0A] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#00E5DF]">
                    Technology
                  </span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
                  Software, AI &amp; Cybersecurity.
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-[#A3A3A3]">
                  Precision enterprise platforms, applied artificial intelligence, and security-by-design systems built for global scale.
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[#00E5DF]/15 pt-5">
                <span className="font-mono-tech text-xs text-[#00E5DF]">
                  Enter THEKOLLI TECH
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#00E5DF] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#000000] transition-transform group-hover:translate-x-1">
                  Open Experience &rarr;
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Independent Brand 2: THEKOLLI RITUALS */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/products/rituals"
              className="group flex h-full flex-col justify-between rounded-[32px] border border-[#193B25]/18 bg-[#F9F7F2] p-8 text-[#193B25] shadow-2xl no-underline transition-transform duration-300 hover:-translate-y-1.5 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#193B25]/14 pb-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/brand/thekolli-rituals-logo.png"
                      alt="THEKOLLI RITUALS"
                      width={56}
                      height={56}
                      className="h-11 w-11 object-contain"
                    />
                    <div>
                      <span className="block font-display text-sm font-bold tracking-[0.14em] text-[#193B25]">
                        THEKOLLI RITUALS
                      </span>
                      <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#4B7351]">
                        A THEKOLLI GROUP Product
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#193B25]/20 bg-[#F2EFE6] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#193B25]">
                    Botanical Care
                  </span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-bold text-[#193B25] sm:text-4xl">
                  Rooted in Nature. Made for You.
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-[#385742]">
                  An Indian botanical beauty and personal care house uniting natural heritage with contemporary international luxury.
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[#193B25]/14 pt-5">
                <span className="font-mono-tech text-xs text-[#4B7351]">
                  Enter THEKOLLI RITUALS
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#193B25] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#F9F7F2] transition-transform group-hover:translate-x-1">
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

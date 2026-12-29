"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { GlassSurface, LiquidAmbientCanvas } from "@/components/ui/GlassSurface";

export function ClosingCtaSection() {
  return (
    <section
      id="contact"
      aria-label="Closing Call to Action"
      className="relative overflow-hidden bg-[#111115] py-20 lg:py-28"
    >
      <LiquidAmbientCanvas />

      <div className="tk-wrap relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassSurface variant="gold" className="rounded-[32px] p-8 sm:p-12 lg:p-16">
            <p className="tk-eyebrow">Start a Dialogue</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#F5F5F7]">
              {siteConfig.tagline}
            </h2>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-[#A1A1AA]">
              Reach out via email to discuss enterprise software, artificial intelligence, cybersecurity, or our 14+ specialized technology services.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="tk-pill verm big">
                Start a conversation &rarr;
              </Link>
              <Link href="/services" className="tk-pill big">
                Explore Services &rarr;
              </Link>
            </div>
          </GlassSurface>
        </motion.div>
      </div>
    </section>
  );
}

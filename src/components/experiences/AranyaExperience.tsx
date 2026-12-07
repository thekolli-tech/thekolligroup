"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { DomainKIcon } from "@/components/brand/DomainKIcon";

const BOTANICAL_PILLARS = [
  {
    index: "01",
    title: "Indian Botanical Heritage",
    detail:
      "Inspired by time-honored botanical traditions, translated through quiet, contemporary luxury.",
  },
  {
    index: "02",
    title: "Mindful Craft",
    detail:
      "Designed around unhurried personal-care rituals with earthy warmth and tactile simplicity.",
  },
  {
    index: "03",
    title: "Transparent Intent",
    detail:
      "Developed under THEKOLLI GROUP with disciplined attention to quality and honest presentation.",
  },
];

const FUTURE_CATEGORIES = [
  { name: "Skincare", note: "Daily botanical rituals" },
  { name: "Haircare", note: "Nourishing plant care" },
  { name: "Artisanal Soaps", note: "Cold-crafted bars" },
  { name: "Botanical Oils", note: "Pure sensory oils" },
  { name: "Bathing Products", note: "Restorative soak rituals" },
  { name: "Natural Fragrances", note: "Earthy aromatic notes" },
];

export function AranyaExperience() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const vesselY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const leafRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1B3B2B] selection:bg-[#1B3B2B] selection:text-[#FAF6EE]">
      {/* Standalone ARANYA Header */}
      <div className="sticky top-0 z-40 border-b border-[#1B3B2B]/12 bg-[#FAF6EE]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/products/aranya"
            className="flex items-center gap-3 no-underline"
          >
            <DomainKIcon variant="aranya" className="h-9 w-9" />
            <div>
              <span className="block font-display text-sm font-bold tracking-[0.22em] text-[#1B3B2B]">
                ARANYA
              </span>
              <span className="block font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#C26D4A]">
                A THEKOLLI GROUP Product
              </span>
            </div>
          </Link>

          <nav
            aria-label="ARANYA Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#philosophy"
              className="font-mono-tech text-xs text-[#465E4F] no-underline transition-colors hover:text-[#1B3B2B]"
            >
              Philosophy
            </a>
            <a
              href="#categories"
              className="font-mono-tech text-xs text-[#465E4F] no-underline transition-colors hover:text-[#1B3B2B]"
            >
              Categories
            </a>
            <Link
              href="/"
              className="font-mono-tech text-xs text-[#B59449] no-underline transition-colors hover:text-[#1B3B2B]"
            >
              &larr; THEKOLLI GROUP
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-mono-tech text-[11px] text-[#4A7C59] no-underline md:hidden"
            >
              &larr; Group
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-[#1B3B2B] px-5 py-2 font-mono-tech text-xs font-semibold text-[#FAF6EE] no-underline transition-colors hover:bg-[#2E5A44]"
            >
              Inquire
            </Link>
          </div>
        </div>
      </div>

      {/* Immersive Botanical Hero with Sculptural Clay Vessel */}
      <section
        ref={heroRef}
        className="border-b border-[#1B3B2B]/12 bg-[#FAF6EE] py-20 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C26D4A]/30 bg-[#F1E9DA] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#4A7C59]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#1B3B2B]">
                BOTANICAL BEAUTY &amp; PERSONAL CARE
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(3.2rem,7vw,5.8rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[#1B3B2B]">
              ARANYA
            </h1>
            <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.28em] text-[#C26D4A]">
              ARANYA &mdash; A THEKOLLI GROUP Product
            </p>

            <p className="mt-6 font-display text-2xl font-semibold tracking-tight text-[#B59449] sm:text-3xl">
              ROOTED IN NATURE. MADE FOR YOU.
            </p>

            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-[#465E4F]">
              An Indian botanical beauty and personal-care house bridging earthy natural heritage with contemporary international luxury.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#categories"
                className="rounded-full bg-[#1B3B2B] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#FAF6EE] no-underline transition-colors hover:bg-[#2E5A44]"
              >
                Explore Categories &rarr;
              </a>
              <Link
                href="/contact"
                className="font-mono-tech text-xs uppercase tracking-widest text-[#C26D4A] underline decoration-[#C26D4A]/50 underline-offset-4 hover:text-[#1B3B2B]"
              >
                Brand Inquiries &rarr;
              </Link>
            </div>
          </motion.div>

          {/* Sculptural Terracotta Clay Vessel & Botanical Illustration */}
          <div className="flex justify-center lg:col-span-5">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: vesselY }}
              className="relative w-full max-w-[390px] rounded-[36px] border border-[#1B3B2B]/15 bg-[#F1E9DA] p-8 text-[#1B3B2B] shadow-xl sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-[#1B3B2B]/12 pb-4 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#4A7C59]">
                <span>Botanical House</span>
                <span>Coming Soon</span>
              </div>

              <div className="my-8 flex flex-col items-center justify-center">
                <motion.svg
                  style={shouldReduceMotion ? undefined : { rotate: leafRotate }}
                  viewBox="0 0 220 220"
                  className="h-52 w-52"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Botanical Leaf Silhouettes Behind Vessel */}
                  <path
                    d="M110 140C72 115 58 68 80 34C108 58 118 98 110 140Z"
                    fill="#3B6B4C"
                    fillOpacity="0.22"
                    stroke="#1B3B2B"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M110 140C146 118 164 76 144 42C118 64 106 102 110 140Z"
                    fill="#4A7C59"
                    fillOpacity="0.18"
                    stroke="#1B3B2B"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  {/* Sculptural Terracotta Clay Vessel */}
                  <path
                    d="M84 96H136L128 112C146 126 154 148 148 172C143 188 128 196 110 196C92 196 77 188 72 172C66 148 74 126 92 112L84 96Z"
                    fill="#C26D4A"
                    stroke="#342722"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />
                  {/* Sandalwood Rim Highlight */}
                  <ellipse
                    cx="110"
                    cy="96"
                    rx="26"
                    ry="6"
                    fill="#D9B99B"
                    stroke="#342722"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                </motion.svg>

                <DomainKIcon variant="aranya" className="mt-2 h-12 w-12" />
                <span className="mt-3 font-display text-xl font-bold tracking-[0.22em] text-[#1B3B2B]">
                  ARANYA
                </span>
                <span className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C26D4A]">
                  A THEKOLLI GROUP Product
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="bg-[#F1E9DA] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#C26D4A]">
              Our Philosophy
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#1B3B2B]">
              Calm, intentional botanical care.
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BOTANICAL_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="rounded-[24px] border border-[#1B3B2B]/15 bg-[#FAF6EE] p-8"
              >
                <span className="font-mono-tech text-xs text-[#B59449]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#1B3B2B]">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#465E4F]">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Product Categories (No fabricated claims/prices/dates) */}
      <section id="categories" className="bg-[#FAF6EE] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#4A7C59]">
              Upcoming Collection Categories
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#1B3B2B]">
              Botanical Beauty &amp; Personal Care.
            </h2>
            <p className="mt-3 font-body text-base text-[#465E4F]">
              Planned categories currently in preparation. Specific details will be announced upon release.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FUTURE_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="flex items-center justify-between rounded-[22px] border border-[#1B3B2B]/15 bg-[#F1E9DA] px-6 py-5"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1B3B2B]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 font-body text-xs text-[#465E4F]">
                    {cat.note}
                  </p>
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C26D4A]">
                  Soon
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 rounded-[32px] border border-[#1B3B2B]/15 bg-[#1B3B2B] p-8 text-[#FAF6EE] sm:p-12">
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#B59449]">
              ARANYA &mdash; A THEKOLLI GROUP Product
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Interested in our upcoming launch?
            </h3>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-[#F1E9DA]/85">
              Connect with THEKOLLI GROUP for brand, distribution, or general inquiries.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-block rounded-full bg-[#FAF6EE] px-7 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#1B3B2B] no-underline transition-colors hover:bg-[#F1E9DA]"
              >
                Get in Touch &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Footer */}
      <footer className="border-t border-[#1B3B2B]/15 bg-[#F1E9DA] py-12">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <DomainKIcon variant="aranya" className="h-7 w-7" />
            <span className="font-mono-tech text-xs text-[#465E4F]">
              ARANYA &mdash; A THEKOLLI GROUP Product &middot; Botanical Beauty &amp; Personal Care
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono-tech text-xs">
            <Link href="/products" className="text-[#465E4F] no-underline hover:text-[#1B3B2B]">
              Brand Ecosystem
            </Link>
            <Link href="/contact" className="text-[#1B3B2B] no-underline hover:underline">
              Contact
            </Link>
            <Link href="/" className="text-[#C26D4A] no-underline hover:underline">
              THEKOLLI GROUP
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

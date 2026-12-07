"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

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
    <div className="min-h-screen bg-[#F9F7F2] text-[#0D3B26] selection:bg-[#0D3B26] selection:text-[#F9F7F2]">
      {/* Standalone ARANYA Header */}
      <div className="sticky top-0 z-40 border-b border-[#0D3B26]/12 bg-[#F9F7F2]/94 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/products/aranya"
            className="flex items-center gap-3 no-underline"
          >
            <Image
              src="/brand/aranya-logo.png"
              alt="THEKOLLI's ARANYA logo"
              width={120}
              height={80}
              priority
              className="h-11 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="ARANYA Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#philosophy"
              className="font-mono-tech text-xs text-[#4B7351] no-underline transition-colors hover:text-[#0D3B26]"
            >
              Philosophy
            </a>
            <a
              href="#categories"
              className="font-mono-tech text-xs text-[#4B7351] no-underline transition-colors hover:text-[#0D3B26]"
            >
              Categories
            </a>
            <Link
              href="/"
              className="font-mono-tech text-xs text-[#B59449] no-underline transition-colors hover:text-[#0D3B26]"
            >
              &larr; THEKOLLI GROUP
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-mono-tech text-[11px] text-[#4B7351] no-underline md:hidden"
            >
              &larr; Group
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-[#0D3B26] px-5 py-2 font-mono-tech text-xs font-semibold text-[#F9F7F2] no-underline transition-colors hover:bg-[#195338]"
            >
              Inquire
            </Link>
          </div>
        </div>
      </div>

      {/* Immersive Botanical Hero on Off-White */}
      <section
        ref={heroRef}
        className="border-b border-[#0D3B26]/12 bg-[#F9F7F2] py-20 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C4A662]/45 bg-[#F2EFE6] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#4B7351]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#0D3B26]">
                BOTANICAL BEAUTY &amp; PERSONAL CARE
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(3.2rem,7vw,5.8rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[#0D3B26]">
              ARANYA
            </h1>
            <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.28em] text-[#4B7351]">
              ARANYA &mdash; A THEKOLLI GROUP Product
            </p>

            <p className="mt-6 font-display text-2xl font-semibold tracking-tight text-[#B59449] sm:text-3xl">
              ROOTED IN NATURE. MADE FOR YOU.
            </p>

            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-[#385742]">
              An Indian botanical beauty and personal-care house bridging earthy natural heritage with contemporary international luxury.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#categories"
                className="rounded-full bg-[#0D3B26] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F9F7F2] no-underline transition-colors hover:bg-[#195338]"
              >
                Explore Categories &rarr;
              </a>
              <Link
                href="/contact"
                className="font-mono-tech text-xs uppercase tracking-widest text-[#B59449] underline decoration-[#B59449]/50 underline-offset-4 hover:text-[#0D3B26]"
              >
                Brand Inquiries &rarr;
              </Link>
            </div>
          </motion.div>

          {/* Sculptural Botanical Emblem & Vessel Card (Logo Colors Only) */}
          <div className="flex justify-center lg:col-span-5">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: vesselY }}
              className="relative w-full max-w-[390px] rounded-[36px] border border-[#0D3B26]/15 bg-[#F2EFE6] p-8 text-[#0D3B26] shadow-xl sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-[#0D3B26]/12 pb-4 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#4B7351]">
                <span>Botanical House</span>
                <span>Coming Soon</span>
              </div>

              <div className="my-8 flex flex-col items-center justify-center">
                <motion.svg
                  style={shouldReduceMotion ? undefined : { rotate: leafRotate }}
                  viewBox="0 0 220 220"
                  className="h-44 w-44"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M110 140C72 115 58 68 80 34C108 58 118 98 110 140Z"
                    fill="#4B7351"
                    fillOpacity="0.24"
                    stroke="#0D3B26"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M110 140C146 118 164 76 144 42C118 64 106 102 110 140Z"
                    fill="#6E8F6B"
                    fillOpacity="0.22"
                    stroke="#0D3B26"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M84 96H136L128 112C146 126 154 148 148 172C143 188 128 196 110 196C92 196 77 188 72 172C66 148 74 126 92 112L84 96Z"
                    fill="#0D3B26"
                    stroke="#C4A662"
                    strokeWidth="1.5"
                  />
                  <ellipse
                    cx="110"
                    cy="96"
                    rx="26"
                    ry="6"
                    fill="#C4A662"
                  />
                </motion.svg>

                <Image
                  src="/brand/aranya-logo.png"
                  alt="THEKOLLI's ARANYA"
                  width={260}
                  height={175}
                  priority
                  className="mt-3 w-48 sm:w-52 h-auto object-contain"
                />
                <span className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#4B7351]">
                  A THEKOLLI GROUP Product
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="bg-[#F2EFE6] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#B59449]">
              Our Philosophy
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#0D3B26]">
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
                className="rounded-[24px] border border-[#0D3B26]/14 bg-[#F9F7F2] p-8"
              >
                <span className="font-mono-tech text-xs text-[#B59449]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#0D3B26]">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#385742]">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Product Categories */}
      <section id="categories" className="bg-[#F9F7F2] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#4B7351]">
              Upcoming Collection Categories
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#0D3B26]">
              Botanical Beauty &amp; Personal Care.
            </h2>
            <p className="mt-3 font-body text-base text-[#385742]">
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
                className="flex items-center justify-between rounded-[22px] border border-[#0D3B26]/14 bg-[#F2EFE6] px-6 py-5"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0D3B26]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 font-body text-xs text-[#4B7351]">
                    {cat.note}
                  </p>
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#B59449]">
                  Soon
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 rounded-[32px] border border-[#0D3B26]/15 bg-[#0D3B26] p-8 text-[#F9F7F2] sm:p-12">
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#C4A662]">
              ARANYA &mdash; A THEKOLLI GROUP Product
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Interested in our upcoming launch?
            </h3>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-[#F2EFE6]/85">
              Connect with THEKOLLI GROUP for brand, distribution, or general inquiries.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-block rounded-full bg-[#F9F7F2] px-7 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0D3B26] no-underline transition-colors hover:bg-[#F2EFE6]"
              >
                Get in Touch &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Footer */}
      <footer className="border-t border-[#0D3B26]/14 bg-[#F2EFE6] py-12">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-4">
            <Image
              src="/brand/aranya-logo.png"
              alt="THEKOLLI's ARANYA"
              width={100}
              height={66}
              className="h-9 w-auto object-contain"
            />
            <span className="font-mono-tech text-xs text-[#385742]">
              A THEKOLLI GROUP Product &middot; Botanical Beauty &amp; Personal Care
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono-tech text-xs">
            <Link href="/products" className="text-[#385742] no-underline hover:text-[#0D3B26]">
              Brand Ecosystem
            </Link>
            <Link href="/contact" className="text-[#0D3B26] no-underline hover:underline">
              Contact
            </Link>
            <Link href="/" className="text-[#B59449] no-underline hover:underline">
              THEKOLLI GROUP
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

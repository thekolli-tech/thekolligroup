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

export function RitualsExperience() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const emblemY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const emblemScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#193B25] selection:bg-[#193B25] selection:text-[#F9F7F2]">
      {/* Standalone THEKOLLI RITUALS Header */}
      <div className="sticky top-0 z-40 border-b border-[#193B25]/12 bg-[#F9F7F2]/94 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/products/rituals"
            className="flex items-center gap-3 no-underline"
          >
            <Image
              src="/brand/thekolli-rituals-logo.png"
              alt="THEKOLLI RITUALS logo"
              width={64}
              height={64}
              priority
              className="h-10 w-10 object-contain"
            />
            <div>
              <span className="block font-display text-sm font-bold tracking-[0.16em] text-[#193B25]">
                THEKOLLI RITUALS
              </span>
              <span className="block font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#4B7351]">
                A THEKOLLI GROUP Product
              </span>
            </div>
          </Link>

          <nav
            aria-label="THEKOLLI RITUALS Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#philosophy"
              className="font-mono-tech text-xs text-[#4B7351] no-underline transition-colors hover:text-[#193B25]"
            >
              Philosophy
            </a>
            <a
              href="#categories"
              className="font-mono-tech text-xs text-[#4B7351] no-underline transition-colors hover:text-[#193B25]"
            >
              Categories
            </a>
            <Link
              href="/"
              className="font-mono-tech text-xs text-[#B59449] no-underline transition-colors hover:text-[#193B25]"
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
              className="rounded-full bg-[#193B25] px-5 py-2 font-mono-tech text-xs font-semibold text-[#F9F7F2] no-underline transition-colors hover:bg-[#275537]"
            >
              Inquire
            </Link>
          </div>
        </div>
      </div>

      {/* Immersive Botanical Hero on Off-White */}
      <section
        ref={heroRef}
        className="border-b border-[#193B25]/12 bg-[#F9F7F2] py-20 lg:py-32"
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
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#193B25]">
                BOTANICAL BEAUTY &amp; PERSONAL CARE
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[#193B25]">
              THEKOLLI RITUALS
            </h1>
            <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.26em] text-[#4B7351]">
              THEKOLLI RITUALS &mdash; A THEKOLLI GROUP Product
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
                className="rounded-full bg-[#193B25] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F9F7F2] no-underline transition-colors hover:bg-[#275537]"
              >
                Explore Categories &rarr;
              </a>
              <Link
                href="/contact"
                className="font-mono-tech text-xs uppercase tracking-widest text-[#B59449] underline decoration-[#B59449]/50 underline-offset-4 hover:text-[#193B25]"
              >
                Brand Inquiries &rarr;
              </Link>
            </div>
          </motion.div>

          {/* Sculptural Botanical Emblem Card (Logo Colors Only) */}
          <div className="flex justify-center lg:col-span-5">
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { y: emblemY, scale: emblemScale }
              }
              className="relative w-full max-w-[390px] rounded-[36px] border border-[#193B25]/15 bg-[#F2EFE6] p-8 text-[#193B25] shadow-xl sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-[#193B25]/12 pb-4 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#4B7351]">
                <span>Botanical House</span>
                <span>Coming Soon</span>
              </div>

              <div className="my-10 flex flex-col items-center justify-center">
                <Image
                  src="/brand/thekolli-rituals-logo.png"
                  alt="THEKOLLI RITUALS Botanical K Emblem"
                  width={260}
                  height={260}
                  priority
                  className="h-48 w-48 sm:h-52 sm:w-52 object-contain"
                />
                <span className="mt-5 font-display text-xl font-bold tracking-[0.18em] text-[#193B25]">
                  THEKOLLI RITUALS
                </span>
                <span className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#4B7351]">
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
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#193B25]">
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
                className="rounded-[24px] border border-[#193B25]/14 bg-[#F9F7F2] p-8"
              >
                <span className="font-mono-tech text-xs text-[#B59449]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#193B25]">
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
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#193B25]">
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
                className="flex items-center justify-between rounded-[22px] border border-[#193B25]/14 bg-[#F2EFE6] px-6 py-5"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#193B25]">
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

          <div className="mt-14 rounded-[32px] border border-[#193B25]/15 bg-[#193B25] p-8 text-[#F9F7F2] sm:p-12">
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#C4A662]">
              THEKOLLI RITUALS &mdash; A THEKOLLI GROUP Product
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
                className="inline-block rounded-full bg-[#F9F7F2] px-7 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#193B25] no-underline transition-colors hover:bg-[#F2EFE6]"
              >
                Get in Touch &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Footer */}
      <footer className="border-t border-[#193B25]/14 bg-[#F2EFE6] py-12">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/thekolli-rituals-logo.png"
              alt="THEKOLLI RITUALS"
              width={40}
              height={40}
              className="h-8 w-8 object-contain"
            />
            <span className="font-mono-tech text-xs text-[#385742]">
              THEKOLLI RITUALS &mdash; A THEKOLLI GROUP Product
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono-tech text-xs">
            <Link href="/products" className="text-[#385742] no-underline hover:text-[#193B25]">
              Brand Ecosystem
            </Link>
            <Link href="/contact" className="text-[#193B25] no-underline hover:underline">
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

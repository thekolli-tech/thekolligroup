"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { servicesCatalog, type OfficialDivision } from "@/config/capabilities";

const TECH_DIVISIONS = [
  {
    code: "01",
    name: "Enterprise Software",
    href: "/enterprise-software",
    summary:
      "Distributed backend systems, core platforms, and resilient APIs engineered for sustained operational load.",
    stack: ["Type-Safe Architecture", "System Integrations", "Legacy Modernization"],
  },
  {
    code: "02",
    name: "Artificial Intelligence",
    href: "/artificial-intelligence",
    summary:
      "Applied AI pipelines, domain-grounded RAG systems, and human-in-the-loop workflow automation.",
    stack: ["Applied Reasoning", "Workflow Agents", "Knowledge Systems"],
  },
  {
    code: "03",
    name: "Cybersecurity",
    href: "/cybersecurity",
    summary:
      "Secure-by-design architecture, identity governance, application hardening, and risk reduction.",
    stack: ["Application Security", "Trust Boundaries", "Infrastructure Hardening"],
  },
];

const SERVICE_FILTERS: Array<"All" | OfficialDivision> = [
  "All",
  "Enterprise Software",
  "Artificial Intelligence",
  "Cybersecurity",
];

export function TechnologiesExperience() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [selectedDivision, setSelectedDivision] = useState<
    "All" | OfficialDivision
  >("All");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const prismRotate = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const prismScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const filteredServices =
    selectedDivision === "All"
      ? servicesCatalog
      : servicesCatalog.filter((s) => s.division === selectedDivision);

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF] selection:bg-[#00E5DF] selection:text-[#000000]">
      {/* Standalone THEKOLLI TECHNOLOGIES Header */}
      <div className="sticky top-0 z-40 border-b border-[#00E5DF]/20 bg-[#000000]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/products/technologies"
            className="flex items-center gap-3 no-underline"
          >
            <Image
              src="/brand/thekolli-technologies-logo.png"
              alt="THEKOLLI Technologies logo"
              width={64}
              height={64}
              priority
              className="h-10 w-10 object-contain"
            />
            <div>
              <span className="block font-display text-sm font-bold tracking-[0.16em] text-[#FFFFFF]">
                THEKOLLI TECHNOLOGIES
              </span>
              <span className="block font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#00E5DF]">
                A THEKOLLI GROUP Product
              </span>
            </div>
          </Link>

          <nav
            aria-label="THEKOLLI Technologies Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#divisions"
              className="font-mono-tech text-xs text-[#A3A3A3] no-underline transition-colors hover:text-[#00E5DF]"
            >
              Divisions
            </a>
            <a
              href="#services"
              className="font-mono-tech text-xs text-[#A3A3A3] no-underline transition-colors hover:text-[#00E5DF]"
            >
              Services
            </a>
            <a
              href="#architecture"
              className="font-mono-tech text-xs text-[#A3A3A3] no-underline transition-colors hover:text-[#00E5DF]"
            >
              Architecture
            </a>
            <Link
              href="/"
              className="font-mono-tech text-xs text-[#00E5DF] no-underline transition-colors hover:text-[#FFFFFF]"
            >
              &larr; THEKOLLI GROUP
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-mono-tech text-[11px] text-[#00E5DF] no-underline md:hidden"
            >
              &larr; Group
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-[#00E5DF] px-4 py-2 font-mono-tech text-xs font-semibold text-[#000000] no-underline transition-colors hover:bg-[#5FF3EE]"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>

      {/* Immersive Hero on Pure Black */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#00E5DF]/15 bg-[#000000] py-20 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <motion.div
            style={shouldReduceMotion ? undefined : { y: heroY }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00E5DF]/35 bg-[#0A0A0A] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#00E5DF]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#00E5DF]">
                THEKOLLI TECHNOLOGIES &middot; A THEKOLLI GROUP Product
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#FFFFFF]">
              Engineering what comes next.
            </h1>

            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-[#B3B3B3]">
              Precision enterprise software, applied artificial intelligence, cybersecurity, and technology services engineered as one coherent systems practice.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#services"
                className="rounded-full bg-[#00E5DF] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#000000] no-underline transition-colors hover:bg-[#5FF3EE]"
              >
                Explore Software Services &rarr;
              </a>
              <a
                href="#divisions"
                className="font-mono-tech text-xs uppercase tracking-widest text-[#00E5DF] underline decoration-[#00E5DF]/40 underline-offset-4 hover:text-[#FFFFFF]"
              >
                Core Divisions &rarr;
              </a>
            </div>
          </motion.div>

          {/* Sculptural 3D-Perspective Engineered Lattice */}
          <div className="flex justify-center lg:col-span-5">
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotate: prismRotate, scale: prismScale }
              }
              className="relative flex w-full max-w-[390px] items-center justify-center rounded-[32px] border border-[#00E5DF]/25 bg-[#0A0A0A] p-10 shadow-2xl"
            >
              <svg
                viewBox="0 0 280 280"
                className="h-64 w-64 sm:h-72 sm:w-72"
                fill="none"
                aria-hidden="true"
              >
                <polygon
                  points="140,20 244,80 244,200 140,260 36,200 36,80"
                  stroke="#00E5DF"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <polygon
                  points="140,48 218,93 218,187 140,232 62,187 62,93"
                  stroke="#008B8B"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                />
                <line x1="140" y1="20" x2="140" y2="260" stroke="#00E5DF" strokeOpacity="0.2" strokeWidth="1" />
                <line x1="36" y1="80" x2="244" y2="200" stroke="#00E5DF" strokeOpacity="0.2" strokeWidth="1" />
                <line x1="244" y1="80" x2="36" y2="200" stroke="#00E5DF" strokeOpacity="0.2" strokeWidth="1" />
                <circle cx="140" cy="140" r="46" stroke="#00E5DF" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <Image
                  src="/brand/thekolli-technologies-logo.png"
                  alt="THEKOLLI Technologies"
                  width={260}
                  height={260}
                  priority
                  className="h-auto w-40 object-contain sm:w-44"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Three Technology Divisions */}
      <section id="divisions" className="bg-[#080808] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#00E5DF]">
              Core Engineering Divisions
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold text-[#FFFFFF]">
              Three disciplines. Precision at scale.
            </h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TECH_DIVISIONS.map((div, idx) => (
              <motion.div
                key={div.code}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-[28px] border border-[#00E5DF]/20 bg-[#000000] p-8 transition-colors hover:border-[#00E5DF]/55"
              >
                <div>
                  <span className="font-mono-tech text-xs text-[#00E5DF]">
                    DIVISION {div.code}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#FFFFFF]">
                    {div.name}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-[#A3A3A3]">
                    {div.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {div.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#00E5DF]/25 bg-[#0A0A0A] px-3 py-1 font-mono-tech text-[11px] text-[#00E5DF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-[#00E5DF]/15 pt-5">
                  <Link
                    href={div.href}
                    className="font-mono-tech text-xs uppercase tracking-wider text-[#00E5DF] no-underline hover:underline"
                  >
                    Explore {div.name} &rarr;
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Software & Technology Services Catalog */}
      <section id="services" className="border-t border-[#00E5DF]/15 bg-[#000000] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#00E5DF]">
              Technology &amp; Software Services
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold text-[#FFFFFF]">
              Services we deliver.
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-[#A3A3A3]">
              Explore our engineering, artificial intelligence, software, cybersecurity, and digital infrastructure offerings organized across our three core divisions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter software services by division"
            className="mt-10 flex flex-wrap gap-2.5 border-b border-[#00E5DF]/15 pb-8"
          >
            {SERVICE_FILTERS.map((div) => {
              const active = selectedDivision === div;
              return (
                <button
                  key={div}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDivision(div)}
                  className={`rounded-full px-5 py-2 font-mono-tech text-xs transition-colors cursor-pointer ${
                    active
                      ? "bg-[#00E5DF] font-semibold text-[#000000]"
                      : "border border-[#00E5DF]/25 bg-[#0A0A0A] text-[#A3A3A3] hover:border-[#00E5DF]/60 hover:text-[#FFFFFF]"
                  }`}
                >
                  {div === "All" ? "All Services" : div}
                </button>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredServices.map((service) => (
              <article
                key={service.number}
                className="rounded-[24px] border border-[#00E5DF]/18 bg-[#0A0A0A] p-7 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#00E5DF]/12 pb-4">
                  <span className="font-mono-tech text-xs font-medium text-[#00E5DF]">
                    {service.number}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                    {service.division}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#FFFFFF] sm:text-2xl">
                  {service.title}
                </h3>
                <ul className="mt-4 space-y-2.5 font-body text-sm leading-relaxed text-[#B3B3B3]">
                  {service.items.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#00E5DF]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Dark-to-Light Contrast Section: Systems Architecture */}
      <section
        id="architecture"
        className="bg-[#FFFFFF] py-24 text-[#000000] lg:py-28"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#008B8B]">
              Systems Architecture
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.04] text-[#000000]">
              Built for operational clarity and long-term resilience.
            </h2>
            <p className="mt-5 font-body text-base leading-relaxed text-[#404040]">
              Every platform and client engagement is engineered with strict interface contracts, predictable failure boundaries, and security designed in from the first line of code.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-[24px] border border-[#000000]/12 bg-[#FAFAFA] p-7">
              <span className="font-mono-tech text-xs text-[#008B8B]">01</span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#000000]">
                Deterministic Contracts
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-[#404040]">
                Typed interfaces, modular domain isolation, and maintainable service boundaries.
              </p>
            </div>
            <div className="rounded-[24px] border border-[#000000]/12 bg-[#FAFAFA] p-7">
              <span className="font-mono-tech text-xs text-[#008B8B]">02</span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#000000]">
                Security From Line One
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-[#404040]">
                Role-based access, input sanitization, and hardened cloud deployment posture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Footer */}
      <footer className="border-t border-[#00E5DF]/15 bg-[#000000] py-12">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3.5">
            <Image
              src="/brand/thekolli-technologies-logo.png"
              alt="THEKOLLI Technologies"
              width={64}
              height={64}
              className="h-9 w-9 object-contain"
            />
            <div>
              <span className="block font-display text-sm font-bold tracking-[0.14em] text-[#FFFFFF]">
                THEKOLLI TECHNOLOGIES
              </span>
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#00E5DF]">
                A THEKOLLI GROUP Product
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6 font-mono-tech text-xs">
            <Link href="/products" className="text-[#A3A3A3] no-underline hover:text-[#00E5DF]">
              Brand Ecosystem
            </Link>
            <Link href="/contact" className="text-[#00E5DF] no-underline hover:underline">
              Contact
            </Link>
            <Link href="/" className="text-[#FFFFFF] no-underline hover:text-[#00E5DF]">
              THEKOLLI GROUP
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

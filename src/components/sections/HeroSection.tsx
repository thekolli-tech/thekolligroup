"use client";

import React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LiquidAmbientCanvas } from "@/components/ui/GlassSurface";

const ORBIT_BADGES = [
  {
    label: "Enterprise Software",
    href: "/enterprise-software",
    pos: "top-3 left-0 sm:left-4",
    floatDuration: 5.5,
    delay: 0.15,
  },
  {
    label: "Applied AI & Agents",
    href: "/artificial-intelligence",
    pos: "top-20 right-0 sm:right-2",
    floatDuration: 6.5,
    delay: 0.28,
  },
  {
    label: "Zero-Trust Security",
    href: "/cybersecurity",
    pos: "bottom-12 left-2 sm:left-6",
    floatDuration: 6,
    delay: 0.4,
  },
  {
    label: "14+ Practices",
    href: "/services",
    pos: "bottom-4 right-2 sm:right-6",
    floatDuration: 7,
    delay: 0.5,
  },
];

export function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 22,
  });

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      aria-label="THEKOLLI GROUP Technology Overview"
      className="tk-blueprint-bg relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10 bg-[#09090B] py-16 lg:py-24"
    >
      {/* Drifting Liquid Gold & Platinum Caustics */}
      <LiquidAmbientCanvas />

      <div className="tk-wrap relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* Left Column: Editorial Headline & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <h1 className="font-display text-[clamp(3.3rem,7vw,6rem)] font-semibold leading-[0.94] tracking-[-0.025em] text-[#F5F5F7]">
            {siteConfig.tagline}
          </h1>

          <p className="mt-7 max-w-xl font-body text-xl leading-relaxed text-[#A1A1AA] sm:text-2xl">
            {siteConfig.heroSupportingCopy}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="#ecosystem" className="tk-pill verm big">
              Explore Divisions &rarr;
            </Link>
            <Link href="/services" className="tk-pill big">
              Service Portfolio &rarr;
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D-Tilt Liquid Glass Orbital Monolith */}
        <motion.div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1100 }}
          className="relative flex min-h-[380px] items-center justify-center lg:col-span-6 lg:min-h-[460px]"
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative flex h-full w-full items-center justify-center"
          >
            {/* Rotating Prismatic Glass Rings */}
            <div
              aria-hidden="true"
              className="tk-spin-slow pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-dashed border-white/15 sm:h-[400px] sm:w-[400px]"
            />
            <div
              aria-hidden="true"
              className="tk-spin-reverse pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-[#D4A359]/30 sm:h-[310px] sm:w-[310px]"
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#E8C68A] shadow-[0_0_12px_#D4A359]" />
            </div>

            {/* Center Frosted Liquid Glass Lens */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "translateZ(36px)" }}
              className="tk-liquid-glass relative z-10 flex h-56 w-56 items-center justify-center rounded-full sm:h-64 sm:w-64"
            >
              <BrandLogo
                className="w-28 sm:w-32"
                priority
                showTechnologies
                technologiesLayout="stacked"
              />
            </motion.div>

            {/* Floating Liquid Glass Capability Chips */}
            {ORBIT_BADGES.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: item.delay },
                  y: {
                    duration: item.floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: item.delay,
                  },
                }}
                style={{ transform: "translateZ(56px)" }}
                className={`absolute z-20 hidden sm:block ${item.pos}`}
              >
                <Link
                  href={item.href}
                  className="tk-liquid-glass inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#F5F5F7] no-underline hover:text-[#E8C68A]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4A359] shadow-[0_0_8px_#D4A359]" />
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Mobile Capability Pills */}
        <div className="grid grid-cols-2 gap-2.5 sm:hidden">
          {ORBIT_BADGES.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="tk-liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-3 py-2.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#F5F5F7] no-underline"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A359]" />
              <span className="truncate">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

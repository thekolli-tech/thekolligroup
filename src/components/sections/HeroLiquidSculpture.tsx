"use client";

import React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";

/**
 * Borderless 3D-parallax Studio Sculpture Stage:
 * Zero boxes, zero cards, zero badges — just the sculpted silver & champagne-gold K
 * floating over a warm studio horizon glow, inspired by the THEKOLLI studio render.
 */
export function HeroLiquidSculpture() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 150,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="relative flex min-h-[360px] w-full flex-col items-center justify-center sm:min-h-[440px]"
    >
      {/* Volumetric Champagne-Gold & Platinum Studio Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A359]/22 blur-[95px] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] left-[44%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F5F7]/14 blur-[70px]"
      />

      {/* Sculpted Silver & Gold K Floating in 3D Space */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative w-56 sm:w-72 lg:w-80">
          <Image
            src={siteConfig.logoPath}
            alt={`${siteConfig.legalName} sculpted emblem`}
            width={1254}
            height={1254}
            priority
            className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Warm Champagne-Gold Studio Floor Reflection */}
        <div
          aria-hidden="true"
          className="mt-1 h-[2px] w-56 rounded-full bg-gradient-to-r from-transparent via-[#E8C68A]/85 to-transparent blur-[0.5px] sm:w-72"
        />
        <div
          aria-hidden="true"
          className="h-6 w-48 rounded-full bg-[#D4A359]/25 blur-xl sm:w-64"
        />

        {/* Crisp Wide-Tracked Wordmark */}
        <span className="mt-1 font-display text-lg font-medium tracking-[0.55em] text-[#F5F5F7] sm:text-xl">
          THEKOLLI
        </span>
      </motion.div>
    </motion.div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BrandLogo } from "@/components/brand/BrandLogo";

/**
 * Interactive 3D Liquid Glass Spatial Stage with a real-time 60fps
 * parametric champagne-gold & platinum-silver wave canvas.
 */
export function HeroLiquidSculpture() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [11, -11]), {
    stiffness: 170,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-13, 13]), {
    stiffness: 170,
    damping: 22,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      const px = (pointerRef.current.x - 0.5) * 32;
      const py = (pointerRef.current.y - 0.5) * 24;

      const ribbons = 11;
      for (let r = 0; r < ribbons; r++) {
        const progress = r / (ribbons - 1);
        const isGold = r % 3 === 0;
        ctx.beginPath();

        for (let x = -20; x <= w + 20; x += 8) {
          const nx = x / w;
          const wave1 = Math.sin(nx * 4.2 + time * 0.9 + r * 0.42) * 26;
          const wave2 = Math.cos(nx * 2.4 - time * 0.65 + r * 0.3) * 16;
          const centerPull =
            Math.exp(-Math.pow((nx - 0.5) * 2.1, 2)) * py * 0.9;
          const y =
            h * (0.28 + progress * 0.46) +
            wave1 +
            wave2 +
            centerPull +
            Math.sin(nx * Math.PI) * px * 0.25;

          if (x === -20) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = isGold
          ? `rgba(212, 163, 89, ${0.22 + (1 - Math.abs(progress - 0.5)) * 0.28})`
          : `rgba(228, 228, 231, ${0.07 + (1 - Math.abs(progress - 0.5)) * 0.12})`;
        ctx.lineWidth = isGold ? 1.35 : 0.9;
        ctx.stroke();
      }

      // Subtle glowing liquid nodes along the central wave
      for (let n = 0; n < 5; n++) {
        const nx = 0.18 + n * 0.16;
        const x = nx * w;
        const y =
          h * 0.5 +
          Math.sin(nx * 4.2 + time * 0.9 + n * 0.8) * 26 +
          Math.cos(nx * 2.4 - time * 0.65) * 16;

        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(232, 198, 138, 0.85)";
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        time += 0.018;
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current = { x: nx, y: ny };
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0.5, y: 0.5 };
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
      className="relative flex min-h-[380px] w-full items-center justify-center sm:min-h-[450px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex h-[360px] w-full max-w-[460px] items-center justify-center sm:h-[420px]"
      >
        {/* Back Spatial Plane: Parametric Liquid Wave Canvas */}
        <div
          style={{ transform: "translateZ(-24px)" }}
          className="tk-liquid-glass absolute inset-0 overflow-hidden rounded-[36px]"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="h-full w-full opacity-95"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-[#09090B]/30"
          />
        </div>

        {/* Middle Spatial Plane: Elevated Liquid Glass Emblem Monolith */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transform: "translateZ(34px)" }}
          className="tk-liquid-glass-dark relative z-10 flex flex-col items-center justify-center rounded-[28px] px-10 py-9 text-center"
        >
          <BrandLogo
            className="w-24 sm:w-28"
            priority
            showTechnologies
            technologiesLayout="stacked"
          />
        </motion.div>

        {/* Foreground Glass Shard 1 (Top-Left) */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transform: "translateZ(62px)" }}
          className="absolute -top-4 left-2 z-20 hidden sm:block sm:-left-6"
        >
          <Link
            href="/enterprise-software"
            className="tk-liquid-glass flex items-center gap-3 rounded-2xl px-4 py-3 no-underline"
          >
            <span className="h-2 w-2 rounded-full bg-[#D4A359] shadow-[0_0_10px_#D4A359]" />
            <div className="leading-tight">
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#D4A359]">
                Software &middot; AI &middot; Security
              </span>
              <span className="block font-display text-sm font-semibold text-[#F5F5F7]">
                3 Core Divisions
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Foreground Glass Shard 2 (Bottom-Right) */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 6.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
          style={{ transform: "translateZ(62px)" }}
          className="absolute -bottom-4 right-2 z-20 hidden sm:block sm:-right-6"
        >
          <Link
            href="/services"
            className="tk-liquid-glass flex items-center gap-3 rounded-2xl px-4 py-3 no-underline"
          >
            <div className="text-right leading-tight">
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                Full-Spectrum Delivery
              </span>
              <span className="block font-display text-sm font-semibold text-[#E8C68A]">
                14+ Engineering Practices &rarr;
              </span>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

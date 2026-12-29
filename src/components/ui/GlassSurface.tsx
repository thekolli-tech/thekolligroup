"use client";

import React, { useRef, useState } from "react";

interface GlassSurfaceProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "gold";
}

/**
 * Interactive Liquid Glass surface with cursor-following specular refraction sheen.
 */
export function GlassSurface({
  children,
  className = "",
  variant = "default",
}: GlassSurfaceProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const baseClass =
    variant === "gold" ? "tk-liquid-glass-dark" : "tk-liquid-glass";

  const glowColor =
    variant === "gold"
      ? "rgba(232, 198, 138, 0.16)"
      : "rgba(245, 245, 247, 0.11)";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`${baseClass} group relative overflow-hidden ${className}`}
    >
      {/* Dynamic Cursor-Tracking Specular Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Ambient drifting liquid-gold & platinum caustics for backdrop-filter refraction.
 */
export function LiquidAmbientCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="tk-orb-1 absolute -top-32 right-[6%] h-[420px] w-[420px] rounded-full bg-[#D4A359]/20 blur-[96px]" />
      <div className="tk-orb-2 absolute top-[38%] -left-24 h-[360px] w-[360px] rounded-full bg-[#E4E4E7]/10 blur-[90px]" />
      <div className="tk-orb-3 absolute -bottom-24 right-[28%] h-[340px] w-[340px] rounded-full bg-[#B8863B]/14 blur-[96px]" />
    </div>
  );
}

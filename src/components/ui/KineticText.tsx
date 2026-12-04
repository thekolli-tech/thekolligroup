"use client";

import React, { useEffect, useRef } from "react";

interface KineticTextProps {
  /** Pipe-separated lines, e.g. "Engineering|what comes|next." */
  text: string;
  className?: string;
  as?: "h1" | "h2" | "div";
}

/**
 * Variable-weight kinetic display typography powered by Bricolage Grotesque.
 * Reacts to pointer proximity when hovered, or breathes gently when idle.
 */
export function KineticText({
  text,
  className = "",
  as: Tag = "div",
}: KineticTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const spans = Array.from(el.querySelectorAll<HTMLElement>(".lt"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      spans.forEach((s) => {
        s.style.fontVariationSettings = '"wght" 500';
      });
      return;
    }

    const onMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let rafId = 0;
    let isVisible = false;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    const tick = (ts: number) => {
      if (isVisible) {
        const t = ts * 0.001;
        const { x: mx, y: my, active } = pointerRef.current;
        spans.forEach((s, i) => {
          let w: number;
          if (active) {
            const r = s.getBoundingClientRect();
            const d = Math.hypot(mx - r.left - r.width / 2, my - r.top - r.height / 2);
            w = 220 + 580 * Math.exp((-d * d) / 51200);
          } else {
            w = 420 + 200 * Math.sin(t * 1.6 + i * 0.45);
          }
          s.style.fontVariationSettings = `"wght" ${w | 0}`;
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [text]);

  const lines = text.split("|");

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={className}
      aria-label={text.replace(/\|/g, " ")}
    >
      {lines.map((line, li) => (
        <span key={li} className="ln block" aria-hidden="true">
          {Array.from(line).map((ch, ci) => (
            <i key={ci} className="lt">
              {ch === " " ? "\u00A0" : ch}
            </i>
          ))}
        </span>
      ))}
    </Tag>
  );
}

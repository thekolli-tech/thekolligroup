"use client";

import React, { useEffect, useRef, useState } from "react";
import { disciplinesData } from "@/config/capabilities";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { KineticText } from "@/components/ui/KineticText";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);
  const lastInteractRef = useRef(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodeBtnsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const selectNode = (idx: number, userTriggered = false) => {
    setActiveIndex(idx);
    activeRef.current = idx;
    if (userTriggered) {
      lastInteractRef.current = Date.now();
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let mx = -999;
    let my = -999;
    let hasPointer = false;
    let qx = 0;
    let qy = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2;
      cy = H * 0.4;
      if (!hasPointer) {
        qx = cx;
        qy = cy;
      }
      if (reducedMotion) {
        draw(0);
      }
    };

    const drawBundle = (
      a: [number, number],
      b: [number, number],
      count: number,
      spread: number,
      color: string,
      alpha: number,
      t: number
    ) => {
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      const m0 = (a[0] + b[0]) / 2;
      const m1 = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      for (let s = 0; s < count; s++) {
        const u = s / (count - 1) - 0.5;
        const w = u * spread + Math.sin(t * 0.8 + s * 0.7) * spread * 0.12;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.quadraticCurveTo(
          m0 + nx * w + (qx - m0) * 0.1,
          m1 + ny * w + (qy - m1) * 0.1,
          b[0],
          b[1]
        );
        ctx.stroke();
      }
    };

    const draw = (t: number) => {
      const rect = canvas.getBoundingClientRect();
      const targetX = hasPointer ? mx - rect.left : cx;
      const targetY = hasPointer ? my - rect.top : cy;
      qx += (targetX - qx) * 0.06;
      qy += (targetY - qy) * 0.06;

      ctx.clearRect(0, 0, W, H);
      const isNarrow = W < 640;
      const R = isNarrow
        ? Math.min(W * 0.28, H * 0.26)
        : Math.min(W * 0.36, H * 0.34);
      const rxScale = isNarrow ? 1.05 : 1.15;
      const ryScale = 0.85;
      const ink =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--ink")
          .trim() || "#342722";
      const center: [number, number] = [cx, cy];

      // Orbital dashed rings
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.14;
      ctx.strokeStyle = ink;
      ctx.setLineDash([2, 8]);
      [0.55, 1, 1.45].forEach((k) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * k * rxScale, R * k * ryScale, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // 5 orbital nodes
      const points: [number, number][] = disciplinesData.map((_, i) => {
        const angle =
          (i / 5) * Math.PI * 2 -
          Math.PI / 2 +
          t * 0.06 +
          ((qx - cx) / (W || 1)) * 0.25;
        const rawX = cx + Math.cos(angle) * R * rxScale;
        const rawY = cy + Math.sin(angle) * R * ryScale;
        const padX = isNarrow ? 52 : 40;
        return [
          Math.max(padX, Math.min(W - padX, rawX)),
          Math.max(28, Math.min(H - 180, rawY)),
        ];
      });

      const currentActive = activeRef.current;
      points.forEach((p, i) => {
        const q = points[(i + 1) % 5];
        drawBundle(p, q, 10, R * 0.5, ink, 0.22, t);
        drawBundle(
          center,
          p,
          14,
          R * 0.6,
          i === currentActive ? "#A52E27" : "#B77A50",
          i === currentActive ? 0.95 : 0.55,
          t
        );
      });

      ctx.globalAlpha = 1;
      nodeBtnsRef.current.forEach((btn, i) => {
        if (btn && points[i]) {
          btn.style.transform = `translate(${points[i][0] - 22}px, ${points[i][1] - 14}px)`;
          btn.style.opacity = "1";
        }
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      hasPointer = true;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();

    let rafId = 0;
    let isHeroVisible = true;
    let lastAutoCycle = Date.now();

    const io = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const tick = (ts: number) => {
      const t = ts * 0.001;
      if (isHeroVisible) {
        draw(t);
      }

      const now = Date.now();
      if (now - lastInteractRef.current > 6000 && now - lastAutoCycle > 3800) {
        lastAutoCycle = now;
        const nextIdx = (activeRef.current + 1) % disciplinesData.length;
        selectNode(nextIdx, false);
      }

      rafId = requestAnimationFrame(tick);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const current = disciplinesData[activeIndex];

  return (
    <section
      id="top"
      aria-label="THEKOLLI Technologies Thread System Hero"
      className="relative h-[calc(100svh-64px)] min-h-[600px] overflow-hidden p-0"
    >
      <h1 className="sr-only">
        {siteConfig.legalName}. {siteConfig.tagline}
      </h1>

      {/* Interactive Thread System Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      {/* Central Official Burgundy & Gold K Logo Plate */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[40%] w-[144px] -translate-x-1/2 -translate-y-1/2 bg-[var(--bg)] px-4 py-3"
      >
        <BrandLogo variant="light" className="w-full" priority />
      </div>

      {/* 5 Orbital Discipline Nodes */}
      <div className="pointer-events-auto">
        {disciplinesData.map((item, idx) => {
          const isOn = idx === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                nodeBtnsRef.current[idx] = el;
              }}
              type="button"
              style={{ opacity: 0 }}
              className={`nd ${isOn ? "on" : ""}`}
              aria-label={item.title}
              aria-pressed={isOn}
              onPointerEnter={() => selectNode(idx, true)}
              onFocus={() => selectNode(idx, true)}
              onClick={() => selectNode(idx, true)}
            >
              <i aria-hidden="true" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom HUD */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-6 pb-7">
        <div className="font-mono-tech text-[0.8rem] text-[#B77A50]">
          {siteConfig.tagline}
        </div>
        <div className="mt-0.5 font-mono-tech text-[0.8rem] text-[var(--ink)]/80">
          {current.title}
        </div>
        <KineticText
          text={current.splitTitle}
          className="hn my-1.5 min-h-[1.9em] font-display text-[clamp(2.4rem,6.8vw,6rem)] font-light leading-[0.94] tracking-[-0.04em]"
          as="div"
        />
        <p
          aria-live="polite"
          className="m-0 min-h-[3.2em] max-w-[46ch] font-body text-base text-[var(--ink)]/85"
        >
          {current.summary}
        </p>
      </div>

      {/* Vertical Scroll Anchor */}
      <a
        href="#company"
        className="scr absolute right-6 bottom-7 hidden sm:block font-mono-tech text-[0.8rem] text-[var(--ink)]/75 no-underline hover:text-[#A52E27]"
        style={{ writingMode: "vertical-rl" }}
      >
        Scroll
      </a>
    </section>
  );
}

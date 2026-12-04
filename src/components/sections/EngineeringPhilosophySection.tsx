"use client";

import React, { useEffect, useRef } from "react";
import { engineeringStations } from "@/config/philosophy";

export function EngineeringPhilosophySection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const vermThreadRef = useRef<SVGSVGElement | null>(null);
  const stationRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const updateScrollThread = () => {
      const container = containerRef.current;
      const verm = vermThreadRef.current;
      if (!container || !verm) return;

      const rect = container.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height)
      );
      verm.style.setProperty("--p", `${(progress * 100).toFixed(2)}%`);

      stationRefs.current.forEach((st) => {
        if (st) {
          st.classList.toggle(
            "on",
            st.getBoundingClientRect().top < window.innerHeight * 0.72
          );
        }
      });
    };

    window.addEventListener("scroll", updateScrollThread, { passive: true });
    window.addEventListener("resize", updateScrollThread);
    updateScrollThread();

    return () => {
      window.removeEventListener("scroll", updateScrollThread);
      window.removeEventListener("resize", updateScrollThread);
    };
  }, []);

  return (
    <section
      id="innovation"
      aria-label="Innovation and Engineering Philosophy"
      className="py-24 lg:py-32"
    >
      <div className="tk-wrap">
        <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-bold">
          How we engineer.
        </h2>

        <div ref={containerRef} className="ap">
          {/* Background Dashed Sandal Thread */}
          <svg
            className="th b"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M50 0C50 12 20 8 20 22S80 30 80 44S20 56 20 68S80 80 80 90S50 96 50 100" />
          </svg>

          {/* Active Scroll-Driven Vermilion Thread */}
          <svg
            ref={vermThreadRef}
            className="th v"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M50 0C50 12 20 8 20 22S80 30 80 44S20 56 20 68S80 80 80 90S50 96 50 100" />
          </svg>

          {/* 4 Alternating Engineering Stations */}
          {engineeringStations.map((station, idx) => {
            const isRight = station.align === "right";
            return (
              <div
                key={station.number}
                ref={(el) => {
                  stationRefs.current[idx] = el;
                }}
                className={`stn z-10 bg-[var(--bg)]/92 py-2 backdrop-blur-[2px] ${isRight ? "r" : ""}`}
                style={{
                  top: `${station.topPercent}%`,
                  ...(isRight ? { right: "20%" } : { left: "20%" }),
                }}
              >
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold">
                  {station.title}
                </h3>
                <p className="mt-2 font-body text-base text-[var(--ink)]/90">
                  {station.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function ProductShowcaseSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 30;
    const rx = -((e.clientY - r.top) / r.height - 0.5) * 20;
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.removeProperty("--ry");
    el.style.removeProperty("--rx");
  };

  return (
    <section
      id="products"
      aria-label="TK Business Suite Product Showcase"
      className="prod-band"
    >
      {/* Oversized Background Monogram Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-2vw] bottom-[-5vw] font-display text-[42vw] font-extrabold leading-[0.8] tracking-[-0.08em] text-[#F8F4EC]/30"
      >
        TK
      </div>

      <div className="tk-wrap relative">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-[#342722]">
          Product
        </p>
        <h2 className="mt-2 font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] text-[#342722]">
          {siteConfig.products.tkBusinessSuite.name}
        </h2>

        {/* Interactive 3D Architectural Stage */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-hidden="true"
          className="stage"
        >
          <div className="rot">
            <div className="pl pa">
              <span className="font-mono-tech text-xs text-[#342722]">
                {siteConfig.products.tkBusinessSuite.name}
              </span>
              <i className="l w-[80%]" />
              <i className="l w-[55%]" />
              <i className="l w-[68%]" />
              <div className="mt-7 flex gap-3">
                <i className="h-[90px] flex-1 bg-[#B77A50]" />
                <i className="h-[90px] flex-1 bg-[#342722]" />
                <i className="h-[90px] flex-1 bg-[#B77A50]" />
              </div>
            </div>

            <div className="pl pb">
              <i style={{ height: "40%" }} />
              <i style={{ height: "70%" }} />
              <i style={{ height: "55%" }} />
              <i style={{ height: "90%" }} />
              <i style={{ height: "35%" }} />
            </div>

            <div className="pl pc">TK</div>
          </div>
        </div>

        {/* Honest, Non-Invented Product Context Card */}
        <div className="relative z-10 mt-4 ml-auto max-w-[490px] bg-[#342722] p-8 text-[#F8F4EC] md:-mt-14">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[#D9B99B]">
            Illustrative composition &mdash; not a screenshot
          </p>
          <p className="mt-3 font-body text-base leading-relaxed text-[#F8F4EC]/95">
            {siteConfig.products.tkBusinessSuite.summary} Details will be shared as they are confirmed.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="tk-pill verm big"
            >
              Ask about TK Business Suite
            </Link>
            <a
              href={`mailto:${siteConfig.contact.email}?subject=TK%20Business%20Suite`}
              className="inline-flex min-h-[52px] items-center border border-[#D9B99B]/60 px-6 font-body text-sm font-medium text-[#F8F4EC] no-underline hover:bg-[#F8F4EC] hover:text-[#342722] transition-colors"
            >
              Direct inquiry &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

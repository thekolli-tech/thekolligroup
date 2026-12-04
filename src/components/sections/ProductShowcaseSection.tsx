"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function ProductShowcaseSection() {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
    const rx = -((e.clientY - r.top) / r.height - 0.5) * 8;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section
      id="products"
      aria-label="Products Launching Soon"
      className="bg-[#B77A50] py-20 text-[#342722] lg:py-28"
    >
      <div className="tk-wrap">
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="tk-liquid-glass rounded-[32px] p-8 transition-transform duration-300 ease-out sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#8E1B22]">
                Proprietary Software
              </span>
              <h2 className="mt-3 font-display text-[clamp(2.8rem,6.5vw,5.2rem)] font-extrabold leading-[0.95] text-[#342722]">
                {siteConfig.products.headline}
              </h2>
              <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-[#342722]/85">
                {siteConfig.products.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/products" className="tk-pill verm big">
                  Products &rarr;
                </Link>
                <a
                  href={`mailto:${siteConfig.contact.email}?subject=Products%20Update`}
                  className="tk-pill big"
                >
                  Notify via Mail
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center lg:col-span-5">
              <div className="w-full max-w-sm rounded-3xl border border-[#342722]/15 bg-[#F8F4EC]/75 p-8 text-center">
                <BrandLogo className="mx-auto w-36" />
                <div className="mt-6 space-y-2.5">
                  <div className="mx-auto h-2 w-4/5 rounded-full bg-[#D9B99B]" />
                  <div className="mx-auto h-2 w-3/5 rounded-full bg-[#D9B99B]" />
                </div>
                <p className="mt-6 font-mono-tech text-xs uppercase tracking-widest text-[#8E1B22]">
                  {siteConfig.products.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

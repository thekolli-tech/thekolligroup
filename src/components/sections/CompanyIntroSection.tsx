"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function CompanyIntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const targets = el.querySelectorAll(".rv");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="company"
      aria-label="Company Introduction"
      className="py-24 lg:py-32"
    >
      <div className="tk-wrap">
        <h2 className="rv max-w-[18ch] font-display text-[clamp(2rem,5.4vw,4.9rem)] font-light leading-[1.04] tracking-[-0.04em]">
          Technology, intelligence and creativity engineered for a changing world.
        </h2>

        <div className="mt-16 flex flex-col items-start gap-8 md:flex-row md:items-end md:gap-14">
          <div className="rv w-[min(280px,65%)]">
            <BrandLogo variant="light" className="w-full" />
            <p className="mt-3 font-mono-tech text-xs text-[#B77A50]">
              THEKOLLI Technologies &mdash; Master Identity
            </p>
          </div>

          <div className="max-w-[440px] md:ml-auto">
            <p className="font-body text-[1.0625rem] leading-[1.7] text-[var(--ink)]/90">
              {siteConfig.description}
            </p>
            <p className="mt-4 font-mono-tech text-xs text-[#B77A50]">
              Engineering. Creativity. Business impact.
            </p>
            <div className="mt-6">
              <Link href="/about" className="tk-pill">
                About THEKOLLI &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { divisionsData } from "@/config/capabilities";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="THEKOLLI Technologies Overview"
      className="tk-arch-grid relative border-b border-[var(--border-subtle)] py-16 lg:py-24"
    >
      <div className="tk-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Editorial Headline & Positioning */}
        <div className="lg:col-span-7">
          <p className="tk-eyebrow">
            {siteConfig.legalName} &middot; {siteConfig.positioning}
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.8rem,6.6vw,5.5rem)] font-bold leading-[0.96] tracking-[-0.035em] text-[#342722]">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-[#5C4B44] sm:text-xl">
            {siteConfig.description}
          </p>

          <p className="mt-4 font-mono-tech text-xs uppercase tracking-wider text-[#8E1B22]">
            {siteConfig.businessModel}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/about" className="tk-btn tk-btn-primary tk-btn-lg">
              Explore THEKOLLI &rarr;
            </Link>
            <Link href="/contact" className="tk-btn tk-btn-lg">
              Start a conversation
            </Link>
          </div>
        </div>

        {/* Right Column: Official Burgundy & Gold K Mark Plate + Division Index */}
        <div className="lg:col-span-5">
          <div className="border border-[#342722]/25 bg-[#FFFFFF] p-8 shadow-[12px_12px_0_rgba(52,39,34,0.06)]">
            <div className="flex items-center justify-between border-b border-[#342722]/15 pb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#5C4B44]">
                Master Brand Identity
              </span>
              <span className="h-2 w-2 rotate-45 bg-[#C5963E]" aria-hidden="true" />
            </div>

            <div className="my-8 flex items-center justify-center py-2">
              <BrandLogo variant="light" className="w-60 sm:w-64" priority />
            </div>

            <div className="border-t border-[#342722]/15 pt-5">
              <span className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8E1B22]">
                Core Divisions
              </span>
              <ul className="mt-3 space-y-2">
                {divisionsData.map((div) => (
                  <li key={div.id}>
                    <Link
                      href={div.href}
                      className="group flex items-center justify-between py-1 font-body text-sm font-medium text-[#342722] no-underline transition-colors hover:text-[#8E1B22]"
                    >
                      <span>
                        <span className="mr-2.5 font-mono-tech text-xs text-[#C5963E]">
                          {div.index}
                        </span>
                        {div.title}
                      </span>
                      <span className="font-mono-tech text-xs text-[#5C4B44] transition-transform group-hover:translate-x-1 group-hover:text-[#8E1B22]">
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

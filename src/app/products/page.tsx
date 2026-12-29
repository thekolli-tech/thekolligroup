import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { divisionsData } from "@/config/capabilities";

export const metadata: Metadata = constructMetadata({
  title: "Products & Platforms | THEKOLLI GROUP",
  description:
    "Explore proprietary technology platforms and core engineering divisions at THEKOLLI GROUP.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <section className="bg-[#FFFFFF] py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">THEKOLLI GROUP &middot; Technology Portfolio</p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#0B1120]">
            Software platforms &amp; core engineering.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#475569] sm:text-xl">
            {siteConfig.products.summary}
          </p>
        </div>

        <div className="my-12 h-px bg-[#DCE2F2]" />

        {/* Proprietary Platforms Coming Soon */}
        <div className="tk-liquid-glass-dark rounded-[32px] p-8 text-[#FFFFFF] sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-[#C99A3D]/40 bg-[#C99A3D]/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-[#FDE68A]">
                {siteConfig.products.status}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
                {siteConfig.products.headline}
              </h2>
              <p className="mt-3 font-body text-base leading-relaxed text-[#CBD5E1]">
                {siteConfig.products.subSummary}
              </p>
            </div>
            <Link href="/contact" className="tk-pill verm big shrink-0">
              Inquire About Early Access &rarr;
            </Link>
          </div>
        </div>

        {/* Core Engineering Divisions */}
        <div className="mt-14">
          <p className="tk-eyebrow">Engineering Divisions</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#0B1120]">
            Explore our technology practices
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {divisionsData.map((division) => (
              <Link
                key={division.id}
                href={division.href}
                className="tk-liquid-glass group flex flex-col justify-between rounded-[28px] p-8 no-underline transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <span className="font-mono-tech text-xs font-semibold text-[#9E1B24]">
                    {division.index}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#0B1120] group-hover:text-[#9E1B24] transition-colors">
                    {division.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-[#475569]">
                    {division.description}
                  </p>
                </div>
                <span className="mt-8 font-mono-tech text-xs font-semibold text-[#9E1B24]">
                  Explore Division &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { DomainKIcon } from "@/components/brand/DomainKIcon";

export const metadata: Metadata = constructMetadata({
  title: "Products & Brands — THEKOLLI GROUP",
  description:
    "Explore THEKOLLI Technologies and ARANYA by THEKOLLI GROUP — dedicated ventures under THEKOLLI GROUP.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="bg-[#F8F4EC] py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#8E1B22]/25 bg-[#8E1B22]/6 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#C5963E]" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E1B22]">
              {siteConfig.legalName} &middot; Brands &amp; Products
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#342722]">
            {siteConfig.products.headline}
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44] sm:text-xl">
            {siteConfig.products.summary}
          </p>
          <p className="mt-3 font-body text-base leading-relaxed text-[#5C4B44]">
            Select a dedicated destination below to enter its standalone brand experience.
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        {/* Dedicated Brand Portals */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Portal 1: THEKOLLI TECHNOLOGIES */}
          <Link
            href="/products/technologies"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#22D3EE]/30 bg-[#060B14] p-8 text-[#F1F5F9] shadow-2xl no-underline transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#22D3EE]/20 pb-5">
                <div className="flex items-center gap-3">
                  <Image
                    src="/brand/thekolli-technologies-logo.png"
                    alt="THEKOLLI Technologies"
                    width={120}
                    height={80}
                    className="h-10 w-auto object-contain"
                  />
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#22D3EE]">
                    A THEKOLLI GROUP Product
                  </span>
                </div>
                <span className="rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#22D3EE]">
                  Tech Brand
                </span>
              </div>

              <h2 className="mt-8 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
                THEKOLLI TECH
              </h2>
              <p className="mt-3 font-body text-base leading-relaxed text-[#94A3B8]">
                Enterprise Software, Artificial Intelligence, and Cybersecurity engineered for modern global organizations.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#22D3EE]/15 pt-5">
              <span className="font-mono-tech text-xs text-[#818CF8]">
                Dedicated Technology Website
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#22D3EE] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#060B14] transition-transform group-hover:translate-x-1">
                Open Technologies &rarr;
              </span>
            </div>
          </Link>

          {/* Portal 2: ARANYA BY THEKOLLI GROUP */}
          <Link
            href="/products/aranya"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#1B3B2B]/25 bg-[#FAF6EE] p-8 text-[#1B3B2B] shadow-xl no-underline transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#1B3B2B]/15 pb-5">
                <div className="flex items-center gap-3">
                  <DomainKIcon variant="aranya" className="h-10 w-10" />
                  <div>
                    <span className="block font-display text-sm font-bold tracking-[0.18em] text-[#1B3B2B]">
                      ARANYA
                    </span>
                    <span className="block font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#4A7C59]">
                      A THEKOLLI GROUP Product
                    </span>
                  </div>
                </div>
                <span className="rounded-full border border-[#1B3B2B]/20 bg-[#1B3B2B]/8 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#1B3B2B]">
                  Botanical Care
                </span>
              </div>

              <h2 className="mt-8 font-display text-3xl font-bold text-[#1B3B2B] sm:text-4xl">
                ARANYA
              </h2>
              <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#B59449]">
                ROOTED IN NATURE. MADE FOR YOU.
              </p>
              <p className="mt-3 font-body text-base leading-relaxed text-[#465E4F]">
                Botanical Beauty &amp; Personal Care crafted with pure plant-derived formulations and mindful simplicity.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#1B3B2B]/15 pt-5">
              <span className="font-mono-tech text-xs text-[#4A7C59]">
                Botanical Beauty &amp; Personal Care
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#FAF6EE] transition-transform group-hover:translate-x-1">
                Open ARANYA &rarr;
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

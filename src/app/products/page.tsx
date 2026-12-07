import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Products & Brands — THEKOLLI GROUP",
  description:
    "Explore THEKOLLI Technologies and ARANYA — independent brands under THEKOLLI GROUP.",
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
          {/* Portal 1: THEKOLLI TECHNOLOGIES (Pure Black + Cyan/Teal) */}
          <Link
            href="/products/technologies"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#00E5DF]/30 bg-[#000000] p-8 text-[#FFFFFF] shadow-2xl no-underline transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#00E5DF]/20 pb-5">
                <div className="flex items-center gap-3">
                  <Image
                    src="/brand/thekolli-technologies-logo.png"
                    alt="THEKOLLI Technologies"
                    width={120}
                    height={80}
                    className="h-10 w-auto object-contain"
                  />
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00E5DF]">
                    A THEKOLLI GROUP Product
                  </span>
                </div>
                <span className="rounded-full border border-[#00E5DF]/35 bg-[#0A0A0A] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#00E5DF]">
                  Tech Brand
                </span>
              </div>

              <h2 className="mt-8 font-display text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
                THEKOLLI TECH
              </h2>
              <p className="mt-3 font-body text-base leading-relaxed text-[#A3A3A3]">
                Enterprise Software, Artificial Intelligence, and Cybersecurity engineered for modern global organizations.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#00E5DF]/15 pt-5">
              <span className="font-mono-tech text-xs text-[#00E5DF]">
                Dedicated Technology Website
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#00E5DF] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#000000] transition-transform group-hover:translate-x-1">
                Open Technologies &rarr;
              </span>
            </div>
          </Link>

          {/* Portal 2: ARANYA (Off-White + Forest Green + Gold) */}
          <Link
            href="/products/aranya"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#0D3B26]/20 bg-[#F9F7F2] p-8 text-[#0D3B26] shadow-xl no-underline transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#0D3B26]/14 pb-5">
                <div className="flex items-center gap-3">
                  <Image
                    src="/brand/aranya-logo.png"
                    alt="THEKOLLI's ARANYA"
                    width={120}
                    height={80}
                    className="h-11 w-auto object-contain"
                  />
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#4B7351]">
                    A THEKOLLI GROUP Product
                  </span>
                </div>
                <span className="rounded-full border border-[#0D3B26]/20 bg-[#F2EFE6] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#0D3B26]">
                  Botanical Care
                </span>
              </div>

              <h2 className="mt-8 font-display text-3xl font-bold text-[#0D3B26] sm:text-4xl">
                ARANYA
              </h2>
              <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#B59449]">
                ROOTED IN NATURE. MADE FOR YOU.
              </p>
              <p className="mt-3 font-body text-base leading-relaxed text-[#385742]">
                Botanical Beauty &amp; Personal Care crafted with pure plant-derived formulations and mindful simplicity.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#0D3B26]/14 pt-5">
              <span className="font-mono-tech text-xs text-[#4B7351]">
                Botanical Beauty &amp; Personal Care
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0D3B26] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#F9F7F2] transition-transform group-hover:translate-x-1">
                Open ARANYA &rarr;
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

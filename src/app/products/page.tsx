import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export const metadata: Metadata = constructMetadata({
  title: "Products — Coming Soon",
  description:
    "Something new is being engineered at THEKOLLI Technologies. Proprietary technology products coming soon.",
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
              {siteConfig.products.status}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#342722]">
            {siteConfig.products.headline}
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44] sm:text-xl">
            {siteConfig.products.summary}
          </p>
          <p className="mt-3 font-body text-base leading-relaxed text-[#5C4B44]">
            {siteConfig.products.subSummary}
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Abstract Architectural Composition */}
          <div className="rounded-[32px] bg-[#342722] p-8 text-[#F8F4EC] shadow-2xl md:p-12 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F8F4EC]/12 pb-5">
              <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#C5963E]">
                {siteConfig.products.status}
              </span>
              <span className="font-mono-tech text-xs text-[#D9B99B]">
                {siteConfig.legalName}
              </span>
            </div>

            <div className="my-10 flex flex-col items-center justify-center py-6">
              <div className="relative flex items-center justify-center">
                <svg
                  viewBox="0 0 280 200"
                  className="h-44 w-64 sm:h-48 sm:w-72"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="18"
                    y="18"
                    width="244"
                    height="164"
                    rx="18"
                    stroke="#C5963E"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                  />
                  <rect
                    x="44"
                    y="38"
                    width="192"
                    height="124"
                    rx="12"
                    stroke="#F8F4EC"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />
                  <line x1="18" y1="100" x2="262" y2="100" stroke="#C5963E" strokeOpacity="0.18" strokeWidth="1" />
                  <line x1="140" y1="18" x2="140" y2="182" stroke="#C5963E" strokeOpacity="0.18" strokeWidth="1" />
                  <circle cx="140" cy="100" r="38" stroke="#8E1B22" strokeWidth="1.5" />
                </svg>
                <div className="absolute flex items-center justify-center rounded-2xl bg-[#F8F4EC] px-6 py-4 shadow-lg">
                  <BrandLogo className="w-20" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-[#F8F4EC]/12 pt-5 text-center">
              <div className="rounded-xl border border-[#F8F4EC]/10 bg-[#F8F4EC]/5 px-3 py-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C5963E]">
                  Division 01
                </span>
                <p className="mt-1 font-display text-xs font-semibold text-[#F8F4EC]">
                  Enterprise Software
                </p>
              </div>
              <div className="rounded-xl border border-[#F8F4EC]/10 bg-[#F8F4EC]/5 px-3 py-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C5963E]">
                  Division 02
                </span>
                <p className="mt-1 font-display text-xs font-semibold text-[#F8F4EC]">
                  Artificial Intelligence
                </p>
              </div>
              <div className="rounded-xl border border-[#F8F4EC]/10 bg-[#F8F4EC]/5 px-3 py-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C5963E]">
                  Division 03
                </span>
                <p className="mt-1 font-display text-xs font-semibold text-[#F8F4EC]">
                  Cybersecurity
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#8E1B22]">
              Proprietary Products
            </p>
            <h2 className="font-display text-3xl font-bold text-[#342722]">
              Built with architectural precision.
            </h2>
            <p className="font-body text-base leading-relaxed text-[#5C4B44]">
              Our product engineering effort draws directly from our three core divisions—combining resilient software architecture, applied intelligence, and security-by-design.
            </p>
            <p className="font-body text-base leading-relaxed text-[#5C4B44]">
              While our upcoming products remain in private development, you can reach out directly to express interest or discuss enterprise engagements.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="tk-pill verm big">
                Stay Informed &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

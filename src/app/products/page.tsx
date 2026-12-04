import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export const metadata: Metadata = constructMetadata({
  title: "Products — Launching Soon",
  description:
    "Proprietary software products from THEKOLLI Technologies — Launching Soon.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Products</p>
          <h1 className="mt-3 font-display text-[clamp(2.8rem,7vw,5.5rem)] font-bold">
            {siteConfig.products.headline}
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed opacity-85">
            {siteConfig.products.summary}
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 bg-[#B77A50] p-8 md:p-12 text-[#342722]">
            <div className="border border-[#342722] bg-[#F8F4EC] p-6 md:p-8 shadow-[18px_18px_0_rgba(52,39,34,0.28)]">
              <div className="flex items-center justify-between border-b border-[#342722]/15 pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#A52E27]">
                  {siteConfig.products.status}
                </span>
                <BrandLogo variant="light" className="w-16" />
              </div>

              <div className="mt-8 space-y-3">
                <div className="h-2.5 w-4/5 bg-[#D9B99B]" />
                <div className="h-2.5 w-3/5 bg-[#D9B99B]" />
                <div className="h-2.5 w-2/3 bg-[#D9B99B]" />
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="h-20 bg-[#B77A50]" />
                <div className="h-20 bg-[#342722]" />
                <div className="h-20 bg-[#A52E27]" />
              </div>
            </div>
            <p className="mt-6 font-mono-tech text-xs text-[#342722]/85">
              {siteConfig.legalName} &mdash; Proprietary Software
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-bold">
              In active engineering.
            </h2>
            <p className="font-body text-base leading-relaxed opacity-85">
              We are building proprietary software products designed with the same architectural precision we bring to our client engineering divisions.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/contact" className="tk-pill verm big">
                Get notified
              </Link>
              <Link href="/services" className="tk-pill big">
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

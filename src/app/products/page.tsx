import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export const metadata: Metadata = constructMetadata({
  title: "Products — TK Business Suite",
  description:
    "Proprietary software products from THEKOLLI Technologies, including TK Business Suite.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Proprietary Products</p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6.5vw,5rem)] font-bold text-[#342722]">
            {siteConfig.products.tkBusinessSuite.name}
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44]">
            {siteConfig.products.tkBusinessSuite.summary}
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 border border-[#342722]/25 bg-[#342722] p-8 md:p-12 text-[#F8F4EC]">
            <div className="border border-[#C5963E]/40 bg-[#F8F4EC] p-6 md:p-8 text-[#342722]">
              <div className="flex items-center justify-between border-b border-[#342722]/15 pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#8E1B22]">
                  {siteConfig.products.tkBusinessSuite.name}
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
                <div className="h-20 bg-[#8E1B22]" />
              </div>
            </div>
            <p className="mt-6 font-mono-tech text-xs text-[#D9B99B]">
              Illustrative architectural composition &mdash; not a product screenshot
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#342722]">
              Engineered for coherent business operations.
            </h2>
            <p className="font-body text-base leading-relaxed text-[#5C4B44]">
              {siteConfig.products.tkBusinessSuite.name} is an independent product initiative from {siteConfig.legalName}, distinct from our bespoke client engineering divisions.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`mailto:${siteConfig.contact.email}?subject=TK%20Business%20Suite`}
                className="tk-btn tk-btn-primary tk-btn-lg"
              >
                Ask about TK Business Suite
              </a>
              <Link href="/contact" className="tk-btn tk-btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

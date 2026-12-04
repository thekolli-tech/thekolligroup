import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function HybridModelSection() {
  return (
    <section
      id="hybrid-model"
      aria-label="Proprietary Products and Technology Services"
      className="bg-[#342722] py-20 text-[#F8F4EC] lg:py-28"
    >
      <div className="tk-wrap">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#C5963E]">
            Hybrid Business Model
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-bold">
            Proprietary products and client engineering.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Proprietary Products */}
          <div className="flex flex-col justify-between border border-[#C5963E]/35 bg-[#2A1F1B] p-8 lg:p-10">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C5963E]">
                01 &middot; Proprietary Product
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold text-[#F8F4EC]">
                {siteConfig.products.tkBusinessSuite.name}
              </h3>
              <p className="mt-4 font-body text-base leading-relaxed text-[#D9B99B]">
                {siteConfig.products.tkBusinessSuite.summary}
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/products"
                className="inline-flex min-h-[46px] items-center border border-[#C5963E] bg-[#8E1B22] px-6 font-body text-sm font-medium text-[#F8F4EC] no-underline transition-colors hover:bg-[#C5963E] hover:text-[#342722]"
              >
                Explore Products &rarr;
              </Link>
            </div>
          </div>

          {/* Technology Services */}
          <div className="flex flex-col justify-between border border-[#D9B99B]/25 bg-[#2A1F1B] p-8 lg:p-10">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D9B99B]">
                02 &middot; Technology Services
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold text-[#F8F4EC]">
                Bespoke Engineering &amp; Advisory
              </h3>
              <p className="mt-4 font-body text-base leading-relaxed text-[#D9B99B]">
                We partner with organizations to design, build, and harden custom software platforms, AI workflows, and secure cloud infrastructure tailored to real operational requirements.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/services"
                className="inline-flex min-h-[46px] items-center border border-[#F8F4EC]/50 px-6 font-body text-sm font-medium text-[#F8F4EC] no-underline transition-colors hover:bg-[#F8F4EC] hover:text-[#342722]"
              >
                Explore Services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

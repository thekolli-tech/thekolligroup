import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export const metadata: Metadata = constructMetadata({
  title: "About",
  description:
    "About THEKOLLI Technologies — a global technology company operating across Enterprise Software, Artificial Intelligence, and Cybersecurity.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">About THEKOLLI Technologies</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold text-[#342722]">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44]">
            {siteConfig.description}
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#B77A50]">
              Leadership &amp; Model
            </p>
            <h2 className="font-display text-3xl font-bold text-[#342722]">
              Founded by {siteConfig.founder}.
            </h2>
            <p className="font-body text-base leading-relaxed text-[#5C4B44]">
              THEKOLLI Technologies operates with a hybrid business model: building proprietary software products alongside delivering specialized technology services for global organizations.
            </p>
            <p className="font-body text-base leading-relaxed text-[#5C4B44]">
              Our work is structured into three dedicated divisions—Enterprise Software, Artificial Intelligence, and Cybersecurity—ensuring architectural rigor across every layer of delivery.
            </p>
            <div className="pt-4">
              <Link href="/services" className="tk-pill verm">
                Explore Services &rarr;
              </Link>
            </div>
          </div>

          <div className="tk-liquid-glass rounded-[28px] p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#342722]/10 pb-4">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#8E1B22]">
                {siteConfig.legalName}
              </span>
              <span className="font-mono-tech text-xs text-[#5C4B44]">
                {siteConfig.contact.address.country}
              </span>
            </div>

            <div className="my-10 flex items-center justify-center">
              <BrandLogo className="w-48" />
            </div>

            <div className="border-t border-[#342722]/10 pt-4 font-mono-tech text-xs text-[#5C4B44]">
              {siteConfig.businessModel}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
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
            <div className="flex flex-wrap gap-3 pt-4">
              <Link href="/enterprise-software" className="tk-btn tk-btn-primary">
                Explore Divisions &rarr;
              </Link>
              <Link href="/contact" className="tk-btn">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="border border-[#342722]/25 bg-[#FFFFFF] p-5 lg:col-span-5">
            <div className="overflow-hidden bg-[#F8F4EC]">
              <Image
                src="/brand/charan-teja-kolli.jpg"
                alt={`${siteConfig.founder} — Founder of ${siteConfig.legalName}`}
                width={600}
                height={660}
                className="h-auto w-full object-cover grayscale contrast-105"
                priority
              />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#342722]/15 pt-3">
              <div>
                <span className="block font-display text-xl font-bold text-[#342722]">
                  {siteConfig.founder}
                </span>
                <span className="block font-mono-tech text-xs text-[#B77A50]">
                  Founder &bull; {siteConfig.legalName}
                </span>
              </div>
              <BrandLogo variant="light" className="w-16" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

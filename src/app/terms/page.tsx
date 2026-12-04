import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Terms of Use",
  description: "Terms of use governing access to the THEKOLLI Technologies website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap max-w-4xl">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-[#A52E27]">
          Legal &amp; Governance
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold">
          Terms of Use
        </h1>
        <p className="mt-3 font-mono-tech text-xs text-[#B77A50]">
          {siteConfig.legalName} &bull; {siteConfig.metadataYear}
        </p>

        <div className="my-12 h-px bg-[var(--border-subtle)]" />

        <div className="space-y-8 font-body text-base leading-relaxed text-[var(--ink)]/85">
          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-3">
              By accessing {siteConfig.domain}, you agree to these Terms of Use. If you do not agree, please discontinue use of this website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              2. Intellectual Property
            </h2>
            <p className="mt-3">
              All brand marks, geometric monograms, visual compositions, editorial copy, and code on this website are the intellectual property of {siteConfig.legalName}. They may not be reproduced or redistributed without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              3. Informational Scope
            </h2>
            <p className="mt-3">
              Content on this website is provided for general informational purposes regarding {siteConfig.legalName}. Formal client engagements and product licensing are governed by separate written agreements.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

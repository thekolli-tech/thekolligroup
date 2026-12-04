import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy",
  description: "Privacy policy and data governance practices for THEKOLLI Technologies.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap max-w-4xl">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-[#A52E27]">
          Legal &amp; Governance
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono-tech text-xs text-[#B77A50]">
          {siteConfig.legalName} &bull; {siteConfig.metadataYear}
        </p>

        <div className="my-12 h-px bg-[var(--border-subtle)]" />

        <div className="space-y-8 font-body text-base leading-relaxed text-[var(--ink)]/85">
          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              1. Commitment to Digital Trust
            </h2>
            <p className="mt-3">
              {siteConfig.legalName} treats privacy as an architectural requirement. This Privacy Policy explains how we handle information shared with us through this website ({siteConfig.domain}) and our direct communication channels.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              2. Information We Receive
            </h2>
            <p className="mt-3">
              We collect personal or business contact details only when you voluntarily provide them via email ({siteConfig.contact.email}), WhatsApp, or direct inquiry forms—such as your name, email address, organization, and project requirements.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              3. Purpose &amp; Discretion
            </h2>
            <p className="mt-3">
              Submitted information is used solely to respond to your inquiry, evaluate potential collaboration, or discuss {siteConfig.legalName} services and products. We do not sell, rent, or distribute your contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              4. Contact
            </h2>
            <p className="mt-3">
              For privacy questions or data requests, contact{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline text-[#A52E27]"
              >
                {siteConfig.contact.email}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

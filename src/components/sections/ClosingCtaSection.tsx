"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { KineticText } from "@/components/ui/KineticText";

export function ClosingCtaSection() {
  return (
    <section
      id="contact"
      aria-label="Closing Call to Action"
      className="end py-24 lg:py-36"
    >
      <div className="tk-wrap">
        <KineticText
          text="Engineering|what comes|next."
          className="font-display text-[clamp(3rem,12vw,10.5rem)] font-light leading-[0.95] tracking-[-0.04em] text-[var(--ink)]"
          as="h2"
        />

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/contact" className="tk-pill verm big">
            Start a conversation
          </Link>
          <a href={`mailto:${siteConfig.contact.email}`} className="tk-pill big">
            {siteConfig.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}

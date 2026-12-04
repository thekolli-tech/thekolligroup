"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function ClosingCtaSection() {
  return (
    <section
      id="contact"
      aria-label="Closing Call to Action"
      className="bg-[#F8F4EC] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="tk-liquid-glass rounded-[32px] p-8 sm:p-12 lg:p-16">
          <p className="tk-eyebrow">Start a Dialogue</p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6.5vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.035em] text-[#342722]">
            {siteConfig.tagline}
          </h2>
          <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-[#5C4B44] sm:text-lg">
            Reach out via email to discuss enterprise software, artificial intelligence, cybersecurity, or our 13 specialized technology services.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="tk-pill verm big">
              Start a conversation &rarr;
            </Link>
            <a href={`mailto:${siteConfig.contact.email}`} className="tk-pill big">
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

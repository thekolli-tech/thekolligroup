import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function ClosingCtaSection() {
  return (
    <section
      id="contact"
      aria-label="Closing Call to Action"
      className="bg-[#F4F6FB] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="tk-liquid-glass rounded-[32px] p-8 sm:p-12 lg:p-16">
          <p className="tk-eyebrow">Start a Dialogue</p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#0B1120]">
            {siteConfig.tagline}
          </h2>
          <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-[#475569] sm:text-lg">
            Reach out via email to discuss enterprise software, artificial intelligence, cybersecurity, or our specialized technology services.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="tk-pill verm big">
              Start a conversation &rarr;
            </Link>
            <Link href="/services" className="tk-pill big">
              Explore Services &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

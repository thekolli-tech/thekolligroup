import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function ClosingCtaSection() {
  return (
    <section
      id="contact"
      aria-label="Contact THEKOLLI Technologies"
      className="py-20 lg:py-28"
    >
      <div className="tk-wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p className="tk-eyebrow">Start a Dialogue</p>
          <h2 className="mt-3 font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.98] text-[#342722]">
            {siteConfig.tagline}
          </h2>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-[#5C4B44]">
            Discuss enterprise software, applied AI, cybersecurity architecture, or TK Business Suite directly with our team.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/contact" className="tk-btn tk-btn-primary tk-btn-lg">
            Contact Us &rarr;
          </Link>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="tk-btn tk-btn-lg"
          >
            {siteConfig.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}

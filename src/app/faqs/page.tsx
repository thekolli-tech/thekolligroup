import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata, getFaqJsonLd } from "@/lib/seo";
import { faqItems } from "@/config/content";
import { GlassSurface } from "@/components/ui/GlassSurface";

export const metadata: Metadata = constructMetadata({
  title: "FAQs",
  description:
    "Frequently asked questions about THEKOLLI GROUP services, AI security, delivery workflow, and global collaboration.",
  path: "/faqs",
});

export default function FaqsPage() {
  const jsonLd = getFaqJsonLd(faqItems);

  return (
    <div className="bg-[#09090B] py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Frequently Asked Questions</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold text-[#F5F5F7]">
              Clear answers.
            </h1>
          </div>
          <p className="max-w-md font-body text-base leading-relaxed text-[#A1A1AA] md:text-right">
            Everything you need to know about working with THEKOLLI GROUP across software, AI, cybersecurity, and global delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {faqItems.map((item, idx) => (
            <details
              key={item.question}
              open={idx < 2}
              className="tk-liquid-glass group rounded-3xl p-6 sm:p-7"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#D4A359]">
                    {item.category}
                  </span>
                  <h2 className="mt-1.5 font-display text-xl font-semibold text-[#F5F5F7]">
                    {item.question}
                  </h2>
                </div>
                <span className="mt-1 shrink-0 font-mono-tech text-lg text-[#D4A359] transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 border-t border-white/10 pt-4 font-body text-sm leading-relaxed text-[#A1A1AA]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-14">
          <GlassSurface variant="gold" className="rounded-[32px] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="tk-eyebrow">Still Have Questions?</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                  Ask our engineering team directly.
                </h2>
              </div>
              <Link href="/contact" className="tk-pill verm big shrink-0">
                Contact THEKOLLI GROUP &rarr;
              </Link>
            </div>
          </GlassSurface>
        </div>
      </div>
    </div>
  );
}

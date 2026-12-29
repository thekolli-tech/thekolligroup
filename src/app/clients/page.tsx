import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { GlassSurface, LiquidAmbientCanvas } from "@/components/ui/GlassSurface";

export const metadata: Metadata = constructMetadata({
  title: "Clients",
  description:
    "Organizations partnering with THEKOLLI GROUP, including Property Studio, across software engineering, digital platforms, and technology delivery.",
  path: "/clients",
});

const CLIENTS = [
  {
    index: "01",
    name: "Property Studio",
    sector: "Real Estate & Property Advisory",
    status: "Featured Client",
    summary:
      "Partnering with Property Studio to architect a modern digital presence, structured property showcase workflows, and resilient web engineering.",
    deliverables: [
      "Web Platform & Digital Experience",
      "Technical SEO & Performance Architecture",
      "Responsive UI/UX Engineering",
      "Ongoing Support & Maintenance",
    ],
  },
];

export default function ClientsPage() {
  return (
    <div className="relative overflow-hidden bg-[#09090B] py-20 lg:py-28">
      <LiquidAmbientCanvas />

      <div className="tk-wrap relative z-10">
        {/* Balanced 2-Column Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">THEKOLLI GROUP &middot; Client Partnerships</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold text-[#F5F5F7]">
              Our clients.
            </h1>
          </div>
          <p className="max-w-md font-body text-base leading-relaxed text-[#A1A1AA] md:text-right">
            Organizations we collaborate with across software engineering, AI workflows, and digital platforms.
          </p>
        </div>

        {/* Featured Client Showcase */}
        <div className="mt-12 space-y-8">
          {CLIENTS.map((client) => (
            <GlassSurface
              key={client.name}
              variant="gold"
              className="rounded-[32px] p-8 sm:p-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                    {client.index}
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#A1A1AA]">
                    {client.sector}
                  </span>
                </div>
                <span className="rounded-full border border-[#D4A359]/40 bg-[#D4A359]/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-[#E8C68A]">
                  {client.status}
                </span>
              </div>

              <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="font-display text-3xl font-semibold text-[#F5F5F7] sm:text-4xl">
                    {client.name}
                  </h2>
                  <p className="mt-4 font-body text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                    {client.summary}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
                    Engagement Scope
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {client.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#09090B]/60 px-4 py-3 font-mono-tech text-xs text-[#E4E4E7]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4A359]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassSurface>
          ))}
        </div>

        {/* Become a Client CTA */}
        <div className="mt-12">
          <GlassSurface className="rounded-[32px] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="tk-eyebrow">Start a Partnership</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                  Interested in working with THEKOLLI GROUP?
                </h2>
                <p className="mt-2 font-body text-sm text-[#A1A1AA]">
                  Explore our 14-practice service portfolio or reach out directly to discuss your goals.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link href="/services" className="tk-pill">
                  Explore Services &rarr;
                </Link>
                <Link href="/contact" className="tk-pill verm">
                  Contact Us &rarr;
                </Link>
              </div>
            </div>
          </GlassSurface>
        </div>
      </div>
    </div>
  );
}

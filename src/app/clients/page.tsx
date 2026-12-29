import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { GlassSurface, LiquidAmbientCanvas } from "@/components/ui/GlassSurface";

export const metadata: Metadata = constructMetadata({
  title: "Clients",
  description:
    "Organizations partnering with THEKOLLI GROUP, including Property Studio (www.propertystudio.org) — a Real Estate Business & Transaction Ecosystem.",
  path: "/clients",
});

const PROPERTY_STUDIO_PARTICIPANTS = [
  {
    role: "Property Seekers",
    detail: "Looking for properties to buy, sell, or rent.",
  },
  {
    role: "Real Estate Agents & Brokers",
    detail: "Sourcing properties, managing clients, and facilitating deals.",
  },
  {
    role: "Channel Partners & Resellers",
    detail: "Collaborating on property sales and earning through transactions.",
  },
  {
    role: "Developers & Builders",
    detail: "Promoting projects and connecting with buyers and sales networks.",
  },
  {
    role: "Landowners & Investors",
    detail: "Exploring curated property and development opportunities.",
  },
  {
    role: "Property Service Professionals",
    detail:
      "Architects, engineers, interior designers, and vendors supporting real-estate projects.",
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
            Organizations and platforms we partner with across enterprise software, interconnected marketplaces, and digital infrastructure.
          </p>
        </div>

        {/* Featured Client: Property Studio */}
        <div className="mt-12">
          <GlassSurface variant="gold" className="rounded-[32px] p-8 sm:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                  01
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#A1A1AA]">
                  Real Estate Business &amp; Transaction Ecosystem
                </span>
              </div>
              <a
                href="https://www.propertystudio.org"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#D4A359]/40 bg-[#D4A359]/15 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-widest text-[#E8C68A] no-underline transition-colors hover:bg-[#D4A359]/25"
              >
                www.propertystudio.org &rarr;
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl font-semibold text-[#F5F5F7] sm:text-4xl">
                  Property Studio
                </h2>
                <p className="mt-4 font-body text-base leading-relaxed text-[#E4E4E7]">
                  Property Studio is a Real Estate Business &amp; Transaction Ecosystem designed to digitise and connect the entire real-estate industry.
                </p>
                <p className="mt-4 font-body text-sm leading-relaxed text-[#A1A1AA]">
                  Rather than operating as just a property-listing portal, it provides a common platform where property professionals manage business activities, discover opportunities, connect with industry participants, and facilitate transactions across an interconnected marketplace and business network.
                </p>

                <div className="mt-7">
                  <a
                    href="https://www.propertystudio.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tk-pill verm"
                  >
                    Visit Property Studio &rarr;
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
                  Ecosystem Participants Connected
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {PROPERTY_STUDIO_PARTICIPANTS.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-2xl border border-white/10 bg-[#09090B]/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    >
                      <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-body text-xs leading-relaxed text-[#A1A1AA]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassSurface>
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

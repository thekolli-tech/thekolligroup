import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Careers",
  description:
    "Talent & Collaboration at THEKOLLI Technologies Ã¢â‚¬â€ general expressions of interest across software engineering, AI, and cybersecurity.",
  path: "/careers",
});

export default function CareersPage() {
  const disciplines = [
    {
      index: "01",
      title: "Enterprise Software Engineering",
      desc: "Builders focused on distributed architectures, type-safe platforms, API design, and resilient production systems.",
    },
    {
      index: "02",
      title: "Artificial Intelligence",
      desc: "Practitioners designing applied reasoning pipelines, custom agents, RAG systems, and measurable automation.",
    },
    {
      index: "03",
      title: "Cybersecurity & Digital Trust",
      desc: "Specialists in secure-by-design systems, application hardening, infrastructure security, and risk reduction.",
    },
  ];

  return (
    <div className="bg-[#09090B] py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Talent &amp; Collaboration</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] text-[#F5F5F7]">
            Build what endures.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#A1A1AA]">
            We welcome conversations with engineers, researchers, security practitioners, and designers who treat software and systems architecture as serious craft.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-[#D4A359]/20 bg-[#FDFBF7] p-6">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
            Current Hiring Status &middot; General Applications Only
          </p>
          <p className="mt-2 font-body text-sm leading-relaxed text-[#A1A1AA]">
            There are no published active job openings at this time. Rather than listing placeholder roles, we accept general expressions of interest and collaboration inquiries year-round.
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {disciplines.map((p) => (
            <div key={p.index} className="tk-liquid-glass rounded-3xl p-8">
              <span className="font-mono-tech text-xs text-[#D4A359]">
                {p.index}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7]">
                {p.title}
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#A1A1AA]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-[32px] bg-[#F5F5F7] p-8 text-[#09090B] lg:p-12">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
            General Expression of Interest
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold">
            Share your work directly with our team.
          </h3>
          <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-[#27272A]">
            Send an introduction to{" "}
            <span className="font-mono-tech text-[#09090B]">{siteConfig.contact.careersEmail}</span>{" "}
            with links to systems, repositories, or design work you have built.
          </p>
          <div className="mt-8">
            <a
              href={`mailto:${siteConfig.contact.careersEmail}?subject=General%20Application%20%E2%80%94%20THEKOLLI%20Technologies`}
              className="tk-pill verm big"
            >
              Send General Application &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

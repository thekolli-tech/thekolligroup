import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Careers & Collaboration",
  description:
    "Collaborate with THEKOLLI Technologies — software engineers, AI researchers, cybersecurity architects, and creative technologists.",
  path: "/careers",
});

export default function CareersPage() {
  const profiles = [
    {
      index: "01",
      title: "Software & Systems Engineers",
      desc: "Builders focused on distributed architectures, type-safe platforms, API design, and resilient production systems.",
    },
    {
      index: "02",
      title: "AI & Automation Engineers",
      desc: "Practitioners designing applied reasoning pipelines, reliable agent workflows, and measurable automation.",
    },
    {
      index: "03",
      title: "Security & Creative Technologists",
      desc: "Specialists in secure-by-design systems, editorial interfaces, brand systems, and performance growth.",
    },
  ];

  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#A52E27]">
            Careers &amp; Collaboration
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98]">
            Build what endures.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[var(--ink)]/85">
            We welcome conversations with engineers, researchers, security practitioners, and designers who treat software and creative systems as serious craft.
          </p>
        </div>

        <div className="my-16 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {profiles.map((p) => (
            <div key={p.index} className="border border-[var(--ink)] p-8">
              <span className="font-mono-tech text-xs text-[#A52E27]">
                {p.index}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold">{p.title}</h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-[var(--ink)]/80">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[#342722] p-8 text-[#F8F4EC] lg:p-12">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D9B99B]">
            Direct Candidacy
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold">
            Share your work directly with our team.
          </h3>
          <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-[#F8F4EC]/85">
            Send an introduction with links to systems, repositories, or design work you have built. Every submission is reviewed directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${siteConfig.contact.careersEmail}?subject=Collaboration%20%E2%80%94%20THEKOLLI%20Technologies`}
              className="tk-pill verm big"
            >
              Email {siteConfig.contact.careersEmail}
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center border border-[#F8F4EC]/60 px-7 font-body text-sm font-medium text-[#F8F4EC] no-underline hover:bg-[#F8F4EC] hover:text-[#342722] transition-colors"
            >
              Contact page &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

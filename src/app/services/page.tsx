"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  servicesCatalog,
  deliverySteps,
  industriesList,
  type OfficialDivision,
} from "@/config/capabilities";

const DIVISIONS: Array<"All" | OfficialDivision> = [
  "All",
  "Enterprise Software",
  "Artificial Intelligence",
  "Cybersecurity",
];

export default function ServicesPage() {
  const [selectedDivision, setSelectedDivision] = useState<
    "All" | OfficialDivision
  >("All");

  const filteredServices =
    selectedDivision === "All"
      ? servicesCatalog
      : servicesCatalog.filter((s) => s.division === selectedDivision);

  return (
    <div className="bg-[#09090B] py-20 lg:py-28">
      <div className="tk-wrap">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Technology Services &middot; Complete Portfolio</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold text-[#F5F5F7]">
            Services we deliver.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#A1A1AA]">
            THEKOLLI GROUP brings together software engineering, advanced AI, automation, digital growth, cloud infrastructure, and cybersecurity under one roof. Filter by division below to explore our full 14-practice service portfolio.
          </p>
        </div>

        {/* Division Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by official division"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-white/10 pb-8"
        >
          {DIVISIONS.map((div) => {
            const active = selectedDivision === div;
            return (
              <button
                key={div}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDivision(div)}
                className={`tk-pill cursor-pointer ${active ? "verm" : ""}`}
              >
                {div === "All" ? `All Services (${servicesCatalog.length})` : div}
              </button>
            );
          })}
        </div>

        {/* Services List */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredServices.map((service) => (
            <article
              key={service.number}
              id={`service-${service.number}`}
              className="tk-liquid-glass flex flex-col justify-between rounded-[28px] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                    {service.number}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    {service.division}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold leading-tight text-[#F5F5F7]">
                  {service.title}
                </h2>

                <ul className="mt-5 space-y-2.5 font-body text-sm leading-relaxed text-[#A1A1AA]">
                  {service.items.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4A359]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* How We Deliver */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Delivery Framework</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F5F5F7] sm:text-4xl">
              How we deliver.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliverySteps.map((item) => (
              <div
                key={item.step}
                className="tk-liquid-glass rounded-3xl p-6"
              >
                <span className="font-mono-tech text-xs font-semibold text-[#D4A359]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-body text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Solutions Across Industries */}
        <div className="mt-14 tk-liquid-glass rounded-[28px] p-8 sm:p-10">
          <p className="tk-eyebrow">Industries</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7] sm:text-3xl">
            Solutions across industries.
          </h2>
          <p className="mt-3 max-w-3xl font-body text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            THEKOLLI GROUP tailors its engineering, AI, and operational services across diverse sectors—with project scope, integrations, compliance requirements, and delivery timelines defined for each engagement.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {industriesList.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-white/12 bg-white/5 px-4 py-2 font-mono-tech text-xs text-[#E4E4E7]"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>

        {/* Direct Engagement CTA */}
        <div className="mt-12 tk-liquid-glass-dark rounded-[32px] p-8 text-[#F5F5F7] sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
                Direct Engagement
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Ready to scope an engagement?
              </h2>
              <p className="mt-2 font-body text-sm text-[#A1A1AA]">
                Share your requirements and our engineering team will respond directly.
              </p>
            </div>
            <Link href="/contact" className="tk-pill verm big self-start md:self-auto">
              Start a Conversation &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

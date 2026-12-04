"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesCatalog, type ServiceOffering } from "@/config/capabilities";

const CATEGORIES: Array<"All" | ServiceOffering["category"]> = [
  "All",
  "AI & Intelligence",
  "Software & Cloud",
  "Security & Infrastructure",
  "Growth & Digital",
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ServiceOffering["category"]
  >("All");

  const filteredServices =
    selectedCategory === "All"
      ? servicesCatalog
      : servicesCatalog.filter((s) => s.category === selectedCategory);

  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Technology Services</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold">
            Services we offer.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed opacity-85">
            From AI strategy, custom agents, and RAG systems to full-stack software, cybersecurity, cloud infrastructure, and digital growth—engineered as one coherent practice.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-[var(--border-subtle)] pb-8"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`tk-pill ${active ? "verm" : ""}`}
              >
                {cat === "All" ? `All (${servicesCatalog.length})` : cat}
              </button>
            );
          })}
        </div>

        {/* Services List */}
        <div className="mt-12 space-y-10">
          {filteredServices.map((service) => (
            <article
              key={service.number}
              id={`service-${service.number}`}
              className="grid grid-cols-1 gap-6 border-b border-[var(--border-subtle)] pb-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs font-medium text-[#A52E27]">
                    {service.number}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#B77A50]">
                    {service.category}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight">
                  {service.title}
                </h2>
              </div>

              <div className="lg:col-span-7">
                <ul className="space-y-2.5 font-body text-base leading-relaxed opacity-90">
                  {service.items.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#A52E27]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[var(--ink)] bg-[var(--bg2)]/35 p-8 md:flex-row md:items-center lg:p-12">
          <div>
            <p className="tk-eyebrow">Start an Engagement</p>
            <h3 className="mt-2 font-display text-3xl font-bold">
              Tell us what you need built, automated, or secured.
            </h3>
          </div>
          <Link href="/contact" className="tk-pill verm big shrink-0">
            Start a conversation &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

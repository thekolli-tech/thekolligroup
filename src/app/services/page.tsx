"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesCatalog, type OfficialDivision } from "@/config/capabilities";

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
          <p className="tk-eyebrow">Technology Services</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold text-[#F5F5F7]">
            Services we deliver.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#A1A1AA]">
            Our three official divisionsÃ¢â‚¬â€Enterprise Software, Artificial Intelligence, and CybersecurityÃ¢â‚¬â€represent what THEKOLLI specializes in. Below are the specific services organizations can engage us to deliver.
          </p>
        </div>

        {/* Division Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by official division"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-[var(--border-subtle)] pb-8"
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
                {div === "All" ? "All Divisions" : div}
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
                  <span className="font-mono-tech text-xs font-medium text-[#D4A359]">
                    {service.number}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#B77A50]">
                    {service.division}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight text-[#F5F5F7]">
                  {service.title}
                </h2>
              </div>

              <div className="lg:col-span-7">
                <ul className="space-y-2.5 font-body text-base leading-relaxed text-[#A1A1AA]">
                  {service.items.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4A359]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-[28px] bg-[#F5F5F7] p-8 text-[#09090B] sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
                Direct Engagement
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Ready to scope an engagement?
              </h2>
              <p className="mt-2 font-body text-sm text-[#27272A]">
                Share your requirements and our team will respond directly.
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

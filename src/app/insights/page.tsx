import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { insightsData } from "@/config/philosophy";

export const metadata: Metadata = constructMetadata({
  title: "Insights | THEKOLLI GROUP",
  description:
    "Engineering perspectives and architectural notes from THEKOLLI GROUP.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div className="bg-[#09090B] py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Insights</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold text-[#F5F5F7]">
              Engineering perspectives.
            </h1>
          </div>
          <p className="max-w-md font-body text-base leading-relaxed text-[#A1A1AA] md:text-right">
            Architectural notes on systems thinking, digital trust, and practical automation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {insightsData.map((article) => (
            <article
              key={article.slug}
              className="tk-liquid-glass flex flex-col justify-between rounded-[28px] p-8"
            >
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                  {article.tag}
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#F5F5F7]">
                  {article.title}
                </h2>
                <p className="mt-4 font-body text-sm font-medium leading-relaxed text-[#E4E4E7]">
                  {article.excerpt}
                </p>
                <div className="mt-4 space-y-3 font-body text-sm leading-relaxed text-[#A1A1AA]">
                  {article.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

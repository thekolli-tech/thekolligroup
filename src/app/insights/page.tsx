import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { insightsData } from "@/config/philosophy";

export const metadata: Metadata = constructMetadata({
  title: "Insights",
  description:
    "Engineering perspectives and architectural notes from THEKOLLI Technologies.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Insights</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold text-[#342722]">
            Engineering perspectives.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44]">
            Architectural notes on systems thinking, digital trust, and practical automation.
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {insightsData.map((article) => (
            <article
              key={article.slug}
              className="border border-[#342722]/20 bg-[#FDFBF7] p-8"
            >
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#8E1B22]">
                {article.tag}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#342722]">
                {article.title}
              </h2>
              <p className="mt-4 font-body text-sm font-medium leading-relaxed text-[#342722]">
                {article.excerpt}
              </p>
              <div className="mt-4 space-y-3 font-body text-sm leading-relaxed text-[#5C4B44]">
                {article.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

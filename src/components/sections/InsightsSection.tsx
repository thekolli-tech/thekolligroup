"use client";

import React, { useState } from "react";
import { insightsData, type InsightArticle } from "@/config/philosophy";

export function InsightsSection() {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  const lead = insightsData[0];
  const side = insightsData.slice(1);

  return (
    <section
      id="insights"
      aria-label="Insights and Engineering Perspectives"
      className="border-t border-[var(--border-subtle)] py-24 lg:py-32"
    >
      <div className="tk-wrap grid grid-cols-1 gap-10 lg:grid-cols-[auto_1fr_360px]">
        {/* Vertical Section Label */}
        <div
          className="font-mono-tech text-xs uppercase tracking-widest text-[#B77A50] lg:[writing-mode:vertical-rl] lg:rotate-180"
        >
          Insights
        </div>

        {/* Lead Essay */}
        <article className="lead">
          <button
            type="button"
            onClick={() => setSelectedArticle(lead)}
            className="ins-link group block w-full text-left bg-transparent border-0 p-0 cursor-pointer"
          >
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#B77A50]">
              {lead.tag}
            </span>
            <div className="mt-3">
              <h3 className="font-display text-[clamp(2rem,4.4vw,3.8rem)] font-semibold leading-[1.08] text-[var(--ink)]">
                {lead.title}
              </h3>
            </div>
            <p className="mt-6 max-w-[54ch] font-body text-base leading-relaxed text-[var(--ink)]/85">
              {lead.excerpt}
            </p>
            <span className="mt-4 inline-block font-mono-tech text-xs text-[#A52E27] group-hover:underline">
              Read note &rarr;
            </span>
          </button>
        </article>

        {/* Secondary Essays */}
        <div className="grid gap-10 lg:mt-20 lg:gap-12">
          {side.map((article) => (
            <article key={article.slug} className="border-t border-[var(--ink)] pt-4">
              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="ins-link group block w-full text-left bg-transparent border-0 p-0 cursor-pointer"
              >
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#B77A50]">
                  {article.tag}
                </span>
                <div className="mt-2">
                  <h3 className="font-display text-[1.65rem] font-semibold leading-tight text-[var(--ink)]">
                    {article.title}
                  </h3>
                </div>
                <p className="mt-3 font-body text-sm leading-relaxed text-[var(--ink)]/80">
                  {article.excerpt}
                </p>
                <span className="mt-3 inline-block font-mono-tech text-xs text-[#A52E27] group-hover:underline">
                  Read note &rarr;
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Reader Dialog */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#342722]/75 p-6 backdrop-blur-xs"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="max-w-2xl w-full border border-[var(--ink)] bg-[var(--bg)] p-8 md:p-10 text-[var(--ink)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#A52E27]">
                {selectedArticle.tag}
              </span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="tk-pill text-xs px-3 min-h-[36px]"
              >
                Close
              </button>
            </div>

            <h3
              id="insight-modal-title"
              className="mt-6 font-display text-3xl font-bold leading-tight"
            >
              {selectedArticle.title}
            </h3>

            <p className="mt-4 font-body text-lg font-medium leading-relaxed text-[var(--ink)]">
              {selectedArticle.excerpt}
            </p>

            <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-[var(--ink)]/85">
              {selectedArticle.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

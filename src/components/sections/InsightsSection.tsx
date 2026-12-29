"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { insightsData, type InsightArticle } from "@/config/philosophy";
import { GlassSurface } from "@/components/ui/GlassSurface";

export function InsightsSection() {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  return (
    <section
      id="insights"
      aria-label="Insights and Engineering Perspectives"
      className="border-b border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Insights</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-semibold text-[#F5F5F7]">
              Engineering perspectives.
            </h2>
          </div>
          <Link href="/insights" className="tk-pill self-start md:self-auto">
            All Engineering Notes &rarr;
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {insightsData.map((article, idx) => (
            <motion.button
              key={article.slug}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              onClick={() => setSelectedArticle(article)}
              className="text-left cursor-pointer"
            >
              <GlassSurface className="flex h-full flex-col justify-between rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1.5">
                <div>
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                    {article.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#F5F5F7] transition-colors group-hover:text-[#E8C68A]">
                    {article.title}
                  </h3>
                  <p className="mt-4 font-body text-sm leading-relaxed text-[#A1A1AA]">
                    {article.excerpt}
                  </p>
                </div>
                <span className="mt-6 inline-block font-mono-tech text-xs font-medium text-[#D4A359]">
                  Read note &rarr;
                </span>
              </GlassSurface>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Animated Liquid Glass Reader Dialog */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="insight-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-6 backdrop-blur-md"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="tk-liquid-glass max-w-2xl w-full rounded-[28px] p-8 md:p-10 text-[#F5F5F7]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                  {selectedArticle.tag}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="tk-pill text-xs px-4 !min-h-[36px]"
                >
                  Close
                </button>
              </div>

              <h3
                id="insight-modal-title"
                className="mt-6 font-display text-3xl font-semibold leading-tight text-[#F5F5F7]"
              >
                {selectedArticle.title}
              </h3>

              <p className="mt-4 font-body text-lg font-medium leading-relaxed text-[#E4E4E7]">
                {selectedArticle.excerpt}
              </p>

              <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-[#A1A1AA]">
                {selectedArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

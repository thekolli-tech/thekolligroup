import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { divisionsData } from "@/config/capabilities";

const division = divisionsData[0];

export const metadata: Metadata = constructMetadata({
  title: division.title,
  description: division.description,
  path: division.href,
});

export default function EnterpriseSoftwarePage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Division {division.index}</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold text-[#342722]">
            {division.title}
          </h1>
          <p className="mt-4 font-mono-tech text-sm text-[#B77A50]">
            {division.subtitle}
          </p>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44]">
            {division.description}
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {division.capabilities.map((cap, idx) => (
            <div key={cap} className="border border-[#342722]/20 bg-[#FDFBF7] p-8">
              <span className="font-mono-tech text-xs text-[#8E1B22]">
                0{idx + 1}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#342722]">
                {cap}
              </h2>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/contact" className="tk-btn tk-btn-primary tk-btn-lg">
            Discuss Enterprise Software &rarr;
          </Link>
          <Link href="/artificial-intelligence" className="tk-btn tk-btn-lg">
            Next: Artificial Intelligence
          </Link>
        </div>
      </div>
    </div>
  );
}

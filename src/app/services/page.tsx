import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { divisionsData } from "@/config/capabilities";

export const metadata: Metadata = constructMetadata({
  title: "Services",
  description:
    "Technology services from THEKOLLI Technologies across Enterprise Software, Artificial Intelligence, and Cybersecurity.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Technology Services</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold text-[#342722]">
            Bespoke engineering and technical advisory.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44]">
            Alongside our proprietary software products, THEKOLLI Technologies partners directly with organizations to architect, build, and harden mission-critical systems.
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="space-y-10">
          {divisionsData.map((div) => (
            <article
              key={div.id}
              className="grid grid-cols-1 gap-8 border-t border-[#342722]/20 pt-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="font-mono-tech text-xs text-[#8E1B22]">
                  {div.index}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#342722]">
                  {div.title}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="font-body text-base leading-relaxed text-[#5C4B44]">
                  {div.description}
                </p>
              </div>
              <div className="lg:col-span-3 flex items-start lg:justify-end">
                <Link href={div.href} className="tk-btn">
                  Division details &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 border border-[#342722]/25 bg-[#FDFBF7] p-8 lg:p-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="tk-eyebrow">Engagement</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-[#342722]">
              Ready to discuss a project?
            </h3>
          </div>
          <Link href="/contact" className="tk-btn tk-btn-primary tk-btn-lg shrink-0">
            Start a conversation &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

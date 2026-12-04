import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { divisionsData } from "@/config/capabilities";

export const metadata: Metadata = constructMetadata({
  title: "Engineering",
  description:
    "Engineering divisions at THEKOLLI Technologies: Enterprise Software, Artificial Intelligence, and Cybersecurity.",
  path: "/engineering",
});

export default function EngineeringPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="tk-eyebrow">Engineering Divisions</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold text-[#342722]">
            Three core divisions, engineered as one practice.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[#5C4B44]">
            We structure our engineering work across Enterprise Software, Artificial Intelligence, and Cybersecurity.
          </p>
        </div>

        <div className="my-14 h-px bg-[var(--border-subtle)]" />

        <div className="space-y-10">
          {divisionsData.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="grid grid-cols-1 gap-8 border-t border-[#342722]/20 pt-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="font-mono-tech text-xs text-[#8E1B22]">
                  DIVISION {item.index}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#342722]">
                  {item.title}
                </h2>
                <p className="mt-2 font-mono-tech text-xs text-[#B77A50]">
                  {item.subtitle}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="font-body text-base leading-relaxed text-[#5C4B44]">
                  {item.description}
                </p>
              </div>

              <div className="lg:col-span-3">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#B77A50]">
                  Focus Areas
                </span>
                <ul className="mt-3 space-y-2 font-body text-sm text-[#342722]">
                  {item.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#8E1B22]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link href="/contact" className="tk-btn tk-btn-primary tk-btn-lg">
            Start a conversation &rarr;
          </Link>
          <Link href="/services" className="tk-btn tk-btn-lg">
            Explore Services
          </Link>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { divisionsData } from "@/config/capabilities";

export function DivisionsSection() {
  return (
    <section
      id="divisions"
      aria-label="Official Company Divisions"
      className="border-t border-[var(--border-subtle)] bg-[#F8F4EC] py-20 lg:py-24"
    >
      <div className="tk-wrap">
        <div className="max-w-2xl">
          <p className="tk-eyebrow">Official Divisions</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-bold text-[#342722]">
            Three divisions, unified by engineering rigor.
          </h2>
          <p className="mt-3 font-body text-base text-[#5C4B44]">
            Every product and client engagement at THEKOLLI Technologies is anchored in our three core divisions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {divisionsData.map((div) => (
            <article
              key={div.id}
              className="tk-liquid-glass flex flex-col justify-between rounded-[28px] p-8 transition-colors hover:border-[#8E1B22]/40"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#342722]/10 pb-4">
                  <span className="font-mono-tech text-xs font-medium text-[#8E1B22]">
                    DIVISION {div.index}
                  </span>
                  <span className="h-2 w-2 rotate-45 bg-[#C5963E]" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-[#342722]">
                  {div.title}
                </h3>
                <p className="mt-2 font-mono-tech text-xs text-[#8E1B22]">
                  {div.subtitle}
                </p>
                <p className="mt-4 font-body text-sm leading-relaxed text-[#5C4B44]">
                  {div.description}
                </p>

                <ul className="mt-6 space-y-2 border-t border-[#342722]/10 pt-5 font-body text-sm text-[#342722]">
                  {div.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#8E1B22]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={div.href}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#8E1B22] no-underline hover:underline"
                >
                  Explore {div.title} &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

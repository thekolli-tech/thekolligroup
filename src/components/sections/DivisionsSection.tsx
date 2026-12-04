import React from "react";
import Link from "next/link";
import { divisionsData } from "@/config/capabilities";

export function DivisionsSection() {
  return (
    <section
      id="divisions"
      aria-label="Core Divisions"
      className="py-20 lg:py-28"
    >
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Three Core Divisions</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-bold text-[#342722]">
              Focused engineering across three disciplines.
            </h2>
          </div>
          <Link href="/services" className="tk-btn self-start md:self-auto">
            View services &rarr;
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {divisionsData.map((div) => (
            <article
              key={div.id}
              className="flex flex-col justify-between border border-[#342722]/20 bg-[#FDFBF7] p-8 transition-colors hover:border-[#8E1B22]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#342722]/15 pb-4">
                  <span className="font-mono-tech text-xs font-medium text-[#8E1B22]">
                    DIVISION {div.index}
                  </span>
                  <span className="h-2 w-2 rotate-45 bg-[#C5963E]" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-[#342722]">
                  {div.title}
                </h3>
                <p className="mt-2 font-mono-tech text-xs text-[#B77A50]">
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

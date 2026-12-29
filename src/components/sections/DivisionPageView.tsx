import React from "react";
import Link from "next/link";

export interface DivisionPageData {
  index: string;
  id: "enterprise-software" | "artificial-intelligence" | "cybersecurity";
  title: string;
  subtitle: string;
  positioning: string;
  capabilities: Array<{ title: string; detail: string }>;
  problemsAddressed: Array<{ problem: string; solution: string }>;
  engineeringApproach: Array<{ step: string; title: string; detail: string }>;
  engagementAreas: string[];
  ctaLabel: string;
  nextDivision: { label: string; href: string };
}

function DivisionHeroGraphic({ id }: { id: DivisionPageData["id"] }) {
  if (id === "enterprise-software") {
    return (
      <div className="rounded-[28px] border border-[#0B1120]/15 bg-[#0B1120] p-8 text-[#FFFFFF] shadow-xl">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-4 font-mono-tech text-[11px] uppercase tracking-widest text-[#C99A3D]">
          <span>System Topology</span>
          <span>Layered Architecture</span>
        </div>
        <svg viewBox="0 0 320 200" className="my-6 w-full" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="280" height="40" rx="8" stroke="#C99A3D" strokeWidth="1.5" />
          <rect x="20" y="80" width="130" height="44" rx="8" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="170" y="80" width="130" height="44" rx="8" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="20" y="144" width="280" height="36" rx="8" stroke="#9E1B24" strokeWidth="1.5" />
          <path d="M85 60v20M235 60v20M85 124v20M235 124v20" stroke="#C99A3D" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
        <p className="font-mono-tech text-xs text-[#DCE2F2]">
          Interface contracts, modular domains, and sustained operational load.
        </p>
      </div>
    );
  }

  if (id === "artificial-intelligence") {
    return (
      <div className="rounded-[28px] border border-[#FFFFFF]/15 bg-[#FFFFFF]/6 p-8 text-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-4 font-mono-tech text-[11px] uppercase tracking-widest text-[#C99A3D]">
          <span>Reasoning Pipeline</span>
          <span>Human-in-the-Loop</span>
        </div>
        <svg viewBox="0 0 320 200" className="my-6 w-full" fill="none" aria-hidden="true">
          <circle cx="54" cy="100" r="22" stroke="#DCE2F2" strokeWidth="1.5" />
          <circle cx="160" cy="52" r="22" stroke="#C99A3D" strokeWidth="1.5" />
          <circle cx="160" cy="148" r="22" stroke="#C99A3D" strokeWidth="1.5" />
          <circle cx="266" cy="100" r="24" stroke="#9E1B24" strokeWidth="2" />
          <path d="M74 90L138 58M74 110L138 142M182 58L244 90M182 142L244 110" stroke="#C99A3D" strokeWidth="1.5" />
        </svg>
        <p className="font-mono-tech text-xs text-[#DCE2F2]">
          Deterministic boundaries, source-grounded retrieval, and measurable oversight.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border border-[#9E1B24]/25 bg-[#0B1120] p-8 text-[#FFFFFF] shadow-xl">
      <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-4 font-mono-tech text-[11px] uppercase tracking-widest text-[#C99A3D]">
        <span>Trust Boundaries</span>
        <span>Secure-by-Design</span>
      </div>
      <svg viewBox="0 0 320 200" className="my-6 w-full" fill="none" aria-hidden="true">
        <circle cx="160" cy="100" r="78" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="160" cy="100" r="54" stroke="#C99A3D" strokeOpacity="0.7" strokeWidth="1.5" />
        <path
          d="M160 60L196 75v26c0 22-15.4 37.8-36 42-20.6-4.2-36-20-36-42V75l36-15z"
          stroke="#9E1B24"
          strokeWidth="2"
        />
        <circle cx="160" cy="100" r="9" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
      <p className="font-mono-tech text-xs text-[#DCE2F2]">
        Identity governance, infrastructure hardening, and continuous risk reduction.
      </p>
    </div>
  );
}

export function DivisionPageView({ data }: { data: DivisionPageData }) {
  const isDarkHero = data.id === "artificial-intelligence";

  return (
    <div>
      {/* 1. Distinctive Hero Section */}
      <section
        className={`border-b border-[var(--border-subtle)] py-20 lg:py-28 ${
          isDarkHero ? "bg-[#0B1120] text-[#FFFFFF]" : "bg-[#FFFFFF] text-[#0B1120]"
        }`}
      >
        <div className="tk-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className={`font-mono-tech text-xs uppercase tracking-[0.22em] ${
                isDarkHero ? "text-[#C99A3D]" : "text-[#9E1B24]"
              }`}
            >
              Official Division {data.index}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-bold leading-[0.98]">
              {data.title}
            </h1>
            <p
              className={`mt-4 font-mono-tech text-sm ${
                isDarkHero ? "text-[#DCE2F2]" : "text-[#9E1B24]"
              }`}
            >
              {data.subtitle}
            </p>
            {/* 2. Clear Division Positioning */}
            <p
              className={`mt-6 max-w-2xl font-body text-lg leading-relaxed ${
                isDarkHero ? "text-[#DCE2F2]" : "text-[#475569]"
              }`}
            >
              {data.positioning}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/contact" className="tk-pill verm big">
                {data.ctaLabel} &rarr;
              </Link>
              <Link
                href="/services"
                className={`font-mono-tech text-xs uppercase tracking-widest underline underline-offset-4 ${
                  isDarkHero
                    ? "text-[#FFFFFF] decoration-[#C99A3D]/60 hover:text-[#C99A3D]"
                    : "text-[#0B1120] decoration-[#9E1B24]/50 hover:text-[#9E1B24]"
                }`}
              >
                View Related Services &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DivisionHeroGraphic id={data.id} />
          </div>
        </div>
      </section>

      {/* 3. Relevant Technology Capabilities */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="tk-wrap">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Technology Capabilities</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#0B1120]">
              Core areas of engineering focus.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="tk-liquid-glass rounded-[24px] p-7"
              >
                <span className="font-mono-tech text-xs text-[#9E1B24]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1120]">
                  {cap.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#475569]">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Business Problems Addressed */}
      <section className="bg-[#DCE2F2] py-20 lg:py-24">
        <div className="tk-wrap">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">Business Problems Addressed</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#0B1120]">
              Turning operational bottlenecks into durable systems.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.problemsAddressed.map((item) => (
              <div
                key={item.problem}
                className="tk-liquid-glass rounded-[24px] p-7"
              >
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[#9E1B24]">
                  Challenge
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1120]">
                  {item.problem}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#475569]">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Engineering Approach & 6. Potential Engagement Areas */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="tk-wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="tk-eyebrow">Engineering Approach</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold text-[#0B1120]">
              How we architect and deliver.
            </h2>
            <div className="mt-8 space-y-5">
              {data.engineeringApproach.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-5 rounded-2xl border border-[#0B1120]/12 bg-[#FDFBF7] p-6"
                >
                  <span className="font-mono-tech text-xs font-medium text-[#9E1B24]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B1120]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-body text-sm leading-relaxed text-[#475569]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#0B1120] p-8 text-[#FFFFFF] shadow-xl">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C99A3D]">
                Potential Engagement Areas
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Ways organizations work with us.
              </h3>
              <ul className="mt-6 space-y-3 border-t border-[#FFFFFF]/12 pt-6 font-body text-sm text-[#DCE2F2]">
                {data.engagementAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C99A3D]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              {/* 7. Relevant CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/12 pt-6">
                <Link href="/contact" className="tk-pill verm">
                  {data.ctaLabel} &rarr;
                </Link>
                <Link
                  href={data.nextDivision.href}
                  className="font-mono-tech text-xs text-[#DCE2F2] underline underline-offset-4 hover:text-[#FFFFFF]"
                >
                  {data.nextDivision.label} &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

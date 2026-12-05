import React from "react";

export function FounderSection() {
  return (
    <section
      id="founder"
      aria-label="Founder and Chief Executive Officer"
      className="my-20 rounded-[32px] bg-[#342722] p-8 text-[#F8F4EC] shadow-2xl sm:p-12 lg:p-16"
    >
      {/* Top Architectural Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F8F4EC]/12 pb-5">
        <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#C5963E]">
          Leadership &amp; Founding Perspective
        </span>
        <span className="font-mono-tech text-xs text-[#D9B99B]">
          THEKOLLI Technologies
        </span>
      </div>

      {/* Asymmetric Two-Column Typographic Editorial Composition */}
      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Founder Identity & Architectural Rule (5 cols) */}
        <div className="relative lg:col-span-5">
          <svg
            viewBox="0 0 80 80"
            className="mb-6 h-10 w-10"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 64V2h62" stroke="#C5963E" strokeWidth="1.5" />
            <path d="M2 28L28 2" stroke="#8E1B22" strokeWidth="1.5" />
          </svg>

          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#F8F4EC]">
            Charan Teja Kolli
          </h2>
          <p className="mt-3 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C5963E]">
            Founder &amp; CEO
          </p>
          <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#D9B99B]/80">
            THEKOLLI Technologies
          </p>

          <div className="mt-7 h-px w-24 bg-[#8E1B22]" aria-hidden="true" />
        </div>

        {/* Right: Editorial Message (7 cols) */}
        <div className="lg:col-span-7">
          <div className="space-y-5 font-body text-base leading-relaxed text-[#D9B99B] sm:text-[17px]">
            <p className="text-[#F8F4EC]">
              THEKOLLI Technologies was founded with a clear ambition: to build meaningful technology through thoughtful engineering, practical innovation, and a long-term vision.
            </p>
            <p>
              Our focus is on developing useful technology products and delivering engineering services across enterprise software, artificial intelligence, and cybersecurity.
            </p>
            <p>
              We believe that strong technology is not defined by complexity alone, but by the problems it solves, the reliability it delivers, and the value it creates over time.
            </p>
          </div>

          <div className="mt-8 border-t border-[#F8F4EC]/12 pt-5">
            <p className="font-mono-tech text-xs text-[#D9B99B]">
              &mdash; Charan Teja Kolli, Founder &amp; CEO
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

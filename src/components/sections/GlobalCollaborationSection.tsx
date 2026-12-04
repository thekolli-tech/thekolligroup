"use client";

import React, { useEffect, useState } from "react";

const CITIES = [
  { name: "London", zone: "Europe/London" },
  { name: "Dubai", zone: "Asia/Dubai" },
  { name: "India", zone: "Asia/Kolkata" },
  { name: "Singapore", zone: "Asia/Singapore" },
  { name: "Sydney", zone: "Australia/Sydney" },
  { name: "New York", zone: "America/New_York" },
];

export function GlobalCollaborationSection() {
  const [times, setTimes] = useState<string[]>(() => CITIES.map(() => "--:--"));

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setTimes(
        CITIES.map((city) =>
          new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: city.zone,
          }).format(now)
        )
      );
    };

    updateClocks();
    const timer = setInterval(updateClocks, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="global"
      aria-label="Global Collaboration"
      className="bg-[#342722] py-24 text-[#F8F4EC] lg:py-32"
    >
      <div className="tk-wrap">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D9B99B]">
          Global Collaboration
        </p>
        <h2 className="mt-2 max-w-[14ch] font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-bold">
          Open to the world.
        </h2>
        <p className="mt-6 max-w-[54ch] font-body text-base leading-relaxed text-[#F8F4EC]/85">
          THEKOLLI works with businesses internationally. Tell us your time zone and we will meet you there.
        </p>

        {/* Live 6-City Time Zone Strip */}
        <div className="relative my-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-[#B77A50] lg:block"
          />
          {CITIES.map((city, idx) => (
            <div
              key={city.name}
              className={`relative bg-[#342722] lg:px-3 ${
                idx % 2 === 0 ? "lg:mt-11" : ""
              }`}
            >
              <b
                className="block font-display text-[clamp(2rem,4.5vw,3.8rem)] font-light tracking-[-0.03em] text-[#F8F4EC]"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {times[idx]}
              </b>
              <span className="font-mono-tech text-xs text-[#D9B99B]">
                {city.name}
              </span>
            </div>
          ))}
        </div>

        <p className="font-mono-tech text-xs text-[#D9B99B]">
          Current local time in six places.
        </p>
      </div>
    </section>
  );
}

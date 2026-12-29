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

interface ClockAngles {
  hourDeg: number;
  minuteDeg: number;
  secondDeg: number;
}

function getZoneAngles(date: Date, timeZone: string): ClockAngles {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(date);

  const getVal = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const hours = getVal("hour") % 12;
  const minutes = getVal("minute");
  const seconds = getVal("second");

  return {
    hourDeg: (hours + minutes / 60) * 30,
    minuteDeg: (minutes + seconds / 60) * 6,
    secondDeg: seconds * 6,
  };
}

const HOUR_TICKS = Array.from({ length: 12 }, (_, idx) => {
  const deg = idx * 30;
  const rad = ((deg - 90) * Math.PI) / 180;
  const isCardinal = idx % 3 === 0;
  const r1 = isCardinal ? 38 : 40;
  const r2 = 44;
  return {
    idx,
    isCardinal,
    x1: Number((50 + r1 * Math.cos(rad)).toFixed(2)),
    y1: Number((50 + r1 * Math.sin(rad)).toFixed(2)),
    x2: Number((50 + r2 * Math.cos(rad)).toFixed(2)),
    y2: Number((50 + r2 * Math.sin(rad)).toFixed(2)),
  };
});

function AnalogClock({
  angles,
  cityName,
}: {
  angles: ClockAngles | null;
  cityName: string;
}) {
  const hourDeg = angles?.hourDeg ?? 0;
  const minuteDeg = angles?.minuteDeg ?? 0;
  const secondDeg = angles?.secondDeg ?? 0;

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={`Analog clock showing current local time in ${cityName}`}
      className="mx-auto h-24 w-24 sm:h-28 sm:w-28"
    >
      {/* Dial Outer Ring */}
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="#141418"
        fillOpacity="0.9"
        stroke="#F5F5F7"
        strokeOpacity="0.16"
        strokeWidth="1.2"
      />

      {/* 12 Numberless Hour Ticks */}
      {HOUR_TICKS.map((t) => (
        <line
          key={t.idx}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.isCardinal ? "#D4A359" : "#F5F5F7"}
          strokeOpacity={t.isCardinal ? 0.95 : 0.28}
          strokeWidth={t.isCardinal ? "1.6" : "1"}
          strokeLinecap="round"
        />
      ))}

      {/* Hour Hand */}
      <line
        x1="50"
        y1="50"
        x2="50"
        y2="27"
        stroke="#F5F5F7"
        strokeWidth="2.8"
        strokeLinecap="round"
        transform={`rotate(${hourDeg} 50 50)`}
      />

      {/* Minute Hand */}
      <line
        x1="50"
        y1="50"
        x2="50"
        y2="17"
        stroke="#E4E4E7"
        strokeWidth="1.8"
        strokeLinecap="round"
        transform={`rotate(${minuteDeg} 50 50)`}
      />

      {/* Second Hand */}
      <line
        x1="50"
        y1="56"
        x2="50"
        y2="15"
        stroke="#D4A359"
        strokeWidth="1.1"
        strokeLinecap="round"
        transform={`rotate(${secondDeg} 50 50)`}
      />

      {/* Center Pin */}
      <circle cx="50" cy="50" r="2.6" fill="#D4A359" />
    </svg>
  );
}

export function GlobalCollaborationSection() {
  const [clocks, setClocks] = useState<Array<ClockAngles | null>>(() =>
    CITIES.map(() => null)
  );

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClocks(CITIES.map((city) => getZoneAngles(now, city.zone)));
    };

    const init = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(init);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="global"
      aria-label="Global Collaboration"
      className="border-b border-white/10 bg-[#09090B] py-20 text-[#F5F5F7] lg:py-28"
    >
      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
              Global Collaboration
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-semibold text-[#F5F5F7]">
              Open to the world.
            </h2>
          </div>
          <div className="max-w-md md:text-right">
            <p className="font-body text-base leading-relaxed text-[#A1A1AA]">
              THEKOLLI GROUP works with organizations internationally. Tell us your time zone and we will meet you there.
            </p>
          </div>
        </div>

        {/* 6 Real-Time Numberless Analog Clocks inside Liquid Glass Lenses */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {CITIES.map((city, idx) => (
            <div
              key={city.name}
              className="tk-liquid-glass flex flex-col items-center rounded-3xl p-5 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <AnalogClock angles={clocks[idx]} cityName={city.name} />
              <span className="mt-4 block font-mono-tech text-xs text-[#E4E4E7]">
                {city.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

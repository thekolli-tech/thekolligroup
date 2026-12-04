import React from "react";

interface TkMonogramProps {
  className?: string;
  animateDraw?: boolean;
  ariaLabel?: string;
  ariaHidden?: boolean;
}

/**
 * Distinctive Geometric TK Monogram
 * Two crossing structural threads forming T and K:
 * - Primary architectural warp/weft in currentColor (Deep Walnut / Ivory)
 * - Active Vermilion (#A52E27) diagonal tension thread
 * - Natural Sandalwood (#B77A50) intersection nodes
 */
export function TkMonogram({
  className = "w-11 h-[26px]",
  animateDraw = false,
  ariaLabel = "THEKOLLI geometric TK monogram",
  ariaHidden = false,
}: TkMonogramProps) {
  return (
    <svg
      viewBox="0 0 200 120"
      className={`${className} ${animateDraw ? "plate-draw" : ""}`}
      role={ariaHidden ? undefined : "img"}
      aria-label={ariaHidden ? undefined : ariaLabel}
      aria-hidden={ariaHidden || undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Subtle architectural registration frame ticks */}
      <path
        d="M10 14H92M50 14V108M116 14V108M116 68L178 14"
        stroke="currentColor"
        strokeWidth="9.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        pathLength={animateDraw ? 1 : undefined}
      />

      {/* Precision counter-thread accent on T-arm & K-stem */}
      <path
        d="M98 14H106M116 14H126"
        stroke="#B77A50"
        strokeWidth="3"
        strokeLinecap="square"
        pathLength={animateDraw ? 1 : undefined}
      />

      {/* Vermilion active tension thread forming the lower K leg */}
      <path
        d="M139 48L184 108"
        stroke="#A52E27"
        strokeWidth="9.5"
        strokeLinecap="square"
        pathLength={animateDraw ? 1 : undefined}
      />

      {/* Woven intersection node */}
      <polygon
        points="139,42 145,48 139,54 133,48"
        fill="#B77A50"
      />
    </svg>
  );
}

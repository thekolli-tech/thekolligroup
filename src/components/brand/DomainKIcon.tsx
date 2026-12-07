import React from "react";

interface DomainKIconProps {
  variant: "technologies" | "aranya";
  className?: string;
}

/**
 * Renders the sculpted THEKOLLI "K" mark in domain-specific colors
 * with a transparent background.
 */
export function DomainKIcon({
  variant,
  className = "h-10 w-10",
}: DomainKIconProps) {
  const palette =
    variant === "technologies"
      ? {
          stem: "#22D3EE",
          upperWing: "#818CF8",
          lowerTail: "#06B6D4",
          rim: "#E0F2FE",
        }
      : {
          stem: "#1B3B2B",
          upperWing: "#B59449",
          lowerTail: "#3B6B4C",
          rim: "#FAF6EE",
        };

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      role="img"
      aria-label={
        variant === "technologies"
          ? "THEKOLLI Technologies K icon"
          : "ARANYA by THEKOLLI GROUP K icon"
      }
    >
      {/* Left vertical sculpted petal */}
      <path
        d="M30 14C30 14 45 6 48 22V56C48 64 38 72 30 78V14Z"
        fill={palette.stem}
        stroke={palette.rim}
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      {/* Upper-right sweeping wing */}
      <path
        d="M28 84C31 66 56 42 98 20C84 44 62 58 38 72C31 76 28 84 28 84Z"
        fill={palette.upperWing}
        stroke={palette.rim}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Lower-right curved arch tail */}
      <path
        d="M32 76C54 58 80 72 104 98C78 100 62 84 46 76C37 72 30 82 34 94C26 88 26 80 32 76Z"
        fill={palette.lowerTail}
        stroke={palette.rim}
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
    </svg>
  );
}

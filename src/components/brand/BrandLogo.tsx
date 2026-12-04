import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  /** Surface context: "light" blends into Ivory; "dark" frames cleanly on Walnut */
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
}

/**
 * Official THEKOLLI Technologies Master Brand Logo
 * Renders the supplied burgundy-and-gold K mark without distortion.
 */
export function BrandLogo({
  variant = "light",
  className = "w-28",
  priority = false,
}: BrandLogoProps) {
  if (variant === "dark") {
    return (
      <div
        className={`inline-flex items-center justify-center border border-[#C5963E]/40 bg-[#FFFFFF] px-3 py-2 ${className}`}
      >
        <Image
          src={siteConfig.logoPath}
          alt={`${siteConfig.legalName} logo`}
          width={1200}
          height={800}
          priority={priority}
          className="h-auto w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center ${className}`}>
      <Image
        src={siteConfig.logoPath}
        alt={`${siteConfig.legalName} logo`}
        width={1200}
        height={800}
        priority={priority}
        className="h-auto w-full object-contain mix-blend-multiply"
      />
    </div>
  );
}

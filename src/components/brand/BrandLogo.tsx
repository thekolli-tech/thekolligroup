import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
  showTechnologies?: boolean;
  sublabel?: string;
  technologiesLayout?: "inline" | "stacked";
}

/**
 * Official THEKOLLI GROUP Master Brand Logo
 * Uses the transparent brushed-silver and champagne-gold sculpted K PNG with zero box or backdrop.
 */
export function BrandLogo({
  className = "w-14",
  priority = false,
  showTechnologies = false,
  sublabel = "Group",
  technologiesLayout = "inline",
}: BrandLogoProps) {
  if (!showTechnologies) {
    return (
      <div className={`inline-flex items-center bg-transparent ${className}`}>
        <Image
          src={siteConfig.logoPath}
          alt={`${siteConfig.legalName} logo`}
          width={800}
          height={800}
          priority={priority}
          className="h-auto w-full object-contain"
        />
      </div>
    );
  }

  if (technologiesLayout === "stacked") {
    return (
      <div className="inline-flex flex-col items-center bg-transparent">
        <div className={className}>
          <Image
            src={siteConfig.logoPath}
            alt={`${siteConfig.legalName} logo`}
            width={800}
            height={800}
            priority={priority}
            className="h-auto w-full object-contain"
          />
        </div>
        <span className="mt-3 font-display text-lg font-bold tracking-[0.26em] text-[#F5F5F7]">
          {siteConfig.name}
        </span>
        <span className="mt-1 font-mono-tech text-[10px] font-medium uppercase tracking-[0.38em] text-[#D4A359]">
          {sublabel}
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 bg-transparent">
      <div className={className}>
        <Image
          src={siteConfig.logoPath}
          alt={`${siteConfig.legalName} logo`}
          width={800}
          height={800}
          priority={priority}
          className="h-auto w-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xs sm:text-sm font-bold tracking-[0.18em] text-[#F5F5F7]">
          {siteConfig.name}
        </span>
        <span className="mt-0.5 font-mono-tech text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.26em] text-[#D4A359]">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

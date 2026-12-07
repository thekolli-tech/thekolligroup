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
 * Uses the transparent-background burgundy-and-gold K PNG with zero box or backdrop.
 */
export function BrandLogo({
  className = "w-24",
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
          width={1200}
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
            width={1200}
            height={800}
            priority={priority}
            className="h-auto w-full object-contain"
          />
        </div>
        <span className="mt-1.5 font-mono-tech text-[10px] font-medium uppercase tracking-[0.38em] text-[#5C4B44]">
          {sublabel}
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 bg-transparent">
      <div className={className}>
        <Image
          src={siteConfig.logoPath}
          alt={`${siteConfig.legalName} logo`}
          width={1200}
          height={800}
          priority={priority}
          className="h-auto w-full object-contain"
        />
      </div>
      <span className="h-4 sm:h-5 w-px bg-[#342722]/20" aria-hidden="true" />
      <span className="font-mono-tech text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.26em] text-[#5C4B44]">
        {sublabel}
      </span>
    </div>
  );
}

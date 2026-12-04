import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

/**
 * Official THEKOLLI Technologies Master Brand Logo
 * Uses the transparent-background burgundy-and-gold K PNG with zero box or backdrop.
 */
export function BrandLogo({
  className = "w-24",
  priority = false,
}: BrandLogoProps) {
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

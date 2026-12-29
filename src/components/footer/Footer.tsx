"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerNavItems } from "@/config/navigation";
import { deliverySteps } from "@/config/capabilities";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B] py-14 text-[#F5F5F7]">
      <div className="tk-wrap">
        <div className="tk-liquid-glass rounded-[32px] p-8 sm:p-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-4">
              <Link
                href="/"
                className="inline-block no-underline"
                aria-label={`${siteConfig.legalName} Home`}
              >
                <BrandLogo className="w-11" showTechnologies />
              </Link>

              <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-[#A1A1AA]">
                {siteConfig.description}
              </p>

              <p className="mt-4 font-mono-tech text-xs text-[#D4A359]">
                {siteConfig.tagline}
              </p>
            </div>

            {/* Delivery Lifecycle Column (Replaces Divisions) */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5F5F7]">
                How We Deliver
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono-tech text-xs text-[#A1A1AA]">
                {deliverySteps.map((item) => (
                  <li key={item.step} className="flex items-center gap-2.5">
                    <span className="text-[#D4A359]">{item.step}</span>
                    <span className="text-[#E4E4E7]">{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ecosystem & Social Column (Replaces Company) */}
            <div className="md:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5F5F7]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 font-body text-sm text-[#A1A1AA]">
                <li>
                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline transition-colors hover:text-[#D4A359]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline transition-colors hover:text-[#D4A359]"
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline transition-colors hover:text-[#D4A359]"
                  >
                    Facebook
                  </a>
                </li>
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="font-mono-tech text-xs text-[#D4A359] transition-colors hover:text-[#E8C68A] cursor-pointer"
                  >
                    Back to top &uarr;
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & Legal Column */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5F5F7]">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 font-body text-sm text-[#A1A1AA]">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium text-[#F5F5F7] underline decoration-[#D4A359] underline-offset-4 transition-colors hover:text-[#D4A359]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="font-mono-tech text-xs text-[#A1A1AA]">
                  {siteConfig.contact.address.country} &middot;{" "}
                  {siteConfig.contact.address.coverage}
                </li>
                <li className="pt-2 flex flex-wrap gap-4 text-xs">
                  {footerNavItems.legal.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="no-underline transition-colors hover:text-[#D4A359]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono-tech text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
            <span>
              &copy; {siteConfig.metadataYear} {siteConfig.legalName}. All rights reserved.
            </span>
            <span>{siteConfig.positioning}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

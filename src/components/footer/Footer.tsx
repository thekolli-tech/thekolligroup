import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerNavItems } from "@/config/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#DCE2F2] bg-[#F4F6FB] py-14 text-[#0B1120]">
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

              <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-[#475569]">
                {siteConfig.description}
              </p>

              <p className="mt-4 font-mono-tech text-xs text-[#9E1B24]">
                {siteConfig.tagline}
              </p>
            </div>

            {/* Divisions Column */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1120]">
                Divisions
              </h3>
              <ul className="mt-4 space-y-2.5 font-body text-sm text-[#475569]">
                {footerNavItems.divisions.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="no-underline transition-colors hover:text-[#9E1B24]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1120]">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 font-body text-sm text-[#475569]">
                {footerNavItems.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="no-underline transition-colors hover:text-[#9E1B24]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Legal Column */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1120]">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 font-body text-sm text-[#475569]">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium text-[#0B1120] underline decoration-[#9E1B24] underline-offset-4 transition-colors hover:text-[#9E1B24]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="font-mono-tech text-xs text-[#475569]">
                  {siteConfig.contact.address.country} &middot;{" "}
                  {siteConfig.contact.address.coverage}
                </li>
                <li className="pt-2 flex flex-wrap gap-4 text-xs">
                  {footerNavItems.legal.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="no-underline transition-colors hover:text-[#9E1B24]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#DCE2F2] pt-6 font-mono-tech text-xs text-[#475569] sm:flex-row sm:items-center">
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

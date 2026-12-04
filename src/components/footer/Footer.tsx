import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerNavItems } from "@/config/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#C5963E]/25 bg-[#342722] py-16 text-[#F8F4EC]">
      <div className="tk-wrap grid grid-cols-1 gap-10 md:grid-cols-12">
        {/* Brand Column */}
        <div className="md:col-span-4">
          <Link
            href="/"
            className="inline-block no-underline"
            aria-label={`${siteConfig.legalName} Home`}
          >
            <BrandLogo variant="dark" className="w-28" />
          </Link>

          <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-[#D9B99B]">
            {siteConfig.description}
          </p>

          <p className="mt-4 font-mono-tech text-xs text-[#C5963E]">
            {siteConfig.tagline}
          </p>
        </div>

        {/* Divisions Column */}
        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8F4EC]">
            Divisions
          </h3>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-[#D9B99B]">
            {footerNavItems.divisions.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#F8F4EC]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation Column */}
        <div className="md:col-span-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8F4EC]">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-[#D9B99B]">
            {footerNavItems.company.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#F8F4EC]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Legal Column */}
        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8F4EC]">
            Contact
          </h3>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-[#D9B99B]">
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="transition-colors hover:text-[#F8F4EC]"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F8F4EC]"
              >
                {siteConfig.contact.phone} (WhatsApp)
              </a>
            </li>
            <li className="font-mono-tech text-xs text-[#D9B99B]/80">
              {siteConfig.contact.address.country} &middot; {siteConfig.contact.address.coverage}
            </li>
            <li className="pt-2 flex flex-wrap gap-4 text-xs">
              {footerNavItems.legal.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#F8F4EC]"
                >
                  {item.label}
                </Link>
              ))}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="tk-wrap mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D9B99B]/20 pt-6 font-mono-tech text-xs text-[#D9B99B]/80 sm:flex-row sm:items-center">
        <span>
          &copy; {siteConfig.metadataYear} {siteConfig.legalName}. All rights reserved.
        </span>
        <span>
          {siteConfig.positioning} &middot; {siteConfig.businessModel}
        </span>
      </div>
    </footer>
  );
}

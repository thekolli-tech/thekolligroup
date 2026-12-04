"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MobileNav } from "./MobileNav";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  if (pathname?.startsWith("/app")) {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[#F8F4EC]/95 backdrop-blur-sm">
        <div className="tk-wrap flex h-[74px] items-center justify-between gap-4">
          {/* Master Brand Logo (Burgundy & Gold K) */}
          <Link
            href="/"
            className="flex items-center gap-3 no-underline shrink-0"
            aria-label={`${siteConfig.legalName} home`}
          >
            <BrandLogo variant="light" className="w-[74px]" priority />
            <span className="hidden xl:inline-block border-l border-[var(--border-subtle)] pl-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5C4B44]">
              Technologies
            </span>
          </Link>

          {/* Desktop Navigation (9 required destinations) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex"
          >
            {mainNavItems.slice(0, 8).map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap font-body text-[13.5px] font-medium transition-colors hover:text-[#8E1B22] ${
                    isActive
                      ? "text-[#8E1B22] underline decoration-2 underline-offset-8"
                      : "text-[#342722]/85"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Contact CTA & Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="tk-btn tk-btn-primary hidden sm:inline-flex"
            >
              Contact
            </Link>

            <button
              ref={openBtnRef}
              type="button"
              id="open-menu"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="tk-menu-drawer"
              className="tk-btn lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          openBtnRef.current?.focus();
        }}
        pathname={pathname}
      />
    </>
  );
}

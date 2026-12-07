"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MobileNav } from "./MobileNav";

const headerLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Careers", href: "/careers" },
];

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

  if (
    pathname?.startsWith("/app") ||
    pathname?.startsWith("/products/technologies") ||
    pathname?.startsWith("/products/aranya")
  ) {
    return null;
  }

  return (
    <>
      <div className="sticky top-3 z-40 px-3 sm:px-4">
        <header className="tk-liquid-glass mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-2 sm:gap-4 rounded-full px-3.5 sm:px-5">
          {/* Transparent Burgundy & Gold K Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 no-underline shrink-0"
            aria-label={`${siteConfig.legalName} home`}
          >
            <BrandLogo className="w-[44px] sm:w-[54px]" priority showTechnologies />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {headerLinks.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap font-body text-sm font-medium transition-colors hover:text-[#8E1B22] ${
                    isActive ? "text-[#8E1B22]" : "text-[#342722]/85"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/contact" className="tk-pill verm hidden sm:inline-flex">
              Contact
            </Link>

            <button
              ref={openBtnRef}
              type="button"
              id="open-menu"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="tk-menu-drawer"
              aria-label="Open full navigation"
              className="tk-pill !px-3.5 sm:!px-5 !text-xs sm:!text-sm"
            >
              Want more?
            </button>
          </div>
        </header>
      </div>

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

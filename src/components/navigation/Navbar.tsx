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
  { label: "Insights", href: "/insights" },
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

  if (pathname?.startsWith("/app")) {
    return null;
  }

  return (
    <>
      <div className="sticky top-3 z-40 px-3 sm:px-6">
        <header className="tk-liquid-nav mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-3 rounded-full px-4 sm:px-6">
          {/* Transparent Gold & Crimson K Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 no-underline shrink-0"
            aria-label={`${siteConfig.legalName} home`}
          >
            <BrandLogo className="w-9 sm:w-10" priority showTechnologies />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {headerLinks.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-4 py-2 font-body text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#FFFFFF] text-[#9E1B24] shadow-[0_2px_10px_rgba(15,23,42,0.06),0_0_0_1px_rgba(116,137,239,0.22)]"
                      : "text-[#0B1120]/80 hover:bg-[#FFFFFF]/65 hover:text-[#0B1120]"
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
            <Link
              href="/contact"
              className="tk-pill verm !min-h-[40px] !px-5 !text-sm hidden sm:inline-flex"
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
              aria-label="Open full navigation"
              className="tk-pill !min-h-[40px] !px-4 !text-xs sm:!text-sm lg:hidden"
            >
              Menu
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

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="tk-wrap flex h-16 items-center justify-between gap-4">
          {/* Official Burgundy & Gold K Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 font-display text-[1.1rem] font-extrabold tracking-[0.16em] text-[var(--ink)] no-underline"
            aria-label={`${siteConfig.legalName} home`}
          >
            <BrandLogo variant="light" className="w-[62px]" priority />
          </Link>

          {/* Right Actions: Contact + Menu (matches reference header cleanly) */}
          <div className="flex items-center gap-2.5">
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
              className="tk-pill"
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

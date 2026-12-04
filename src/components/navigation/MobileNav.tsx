"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { mainNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileNav({ isOpen, onClose, pathname }: MobileNavProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      id="tk-menu-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site Menu"
      aria-hidden={!isOpen}
      style={{
        clipPath: isOpen ? "inset(0 0 0 0)" : "inset(0 0 0 100%)",
        visibility: isOpen ? "visible" : "hidden",
        transition: isOpen
          ? "clip-path 0.5s cubic-bezier(0.7, 0, 0.2, 1)"
          : "clip-path 0.5s cubic-bezier(0.7, 0, 0.2, 1), visibility 0s 0.5s",
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#342722] px-6 py-6 text-[#F8F4EC]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D9B99B]">
          {siteConfig.legalName}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[44px] items-center border border-[#F8F4EC] px-5 font-body text-sm font-medium text-[#F8F4EC] hover:bg-[#F8F4EC] hover:text-[#342722] transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>

      {/* Navigation Links (All 9 destinations) */}
      <nav aria-label="Mobile Navigation" className="my-6 flex flex-col">
        {mainNavItems.map((item, idx) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`group flex items-baseline gap-4 border-b border-[#D9B99B]/15 py-2.5 font-display text-2xl leading-tight no-underline transition-colors hover:text-[#C5963E] ${
                isActive ? "font-bold text-[#C5963E]" : "font-normal text-[#F8F4EC]"
              }`}
            >
              <span className="font-mono-tech text-xs text-[#D9B99B]/70">
                0{idx + 1}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Contact Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D9B99B]/20 pt-4 font-mono-tech text-xs text-[#D9B99B]">
        <span>{siteConfig.tagline}</span>
        <div className="flex flex-wrap gap-5">
          <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#F8F4EC]">
            {siteConfig.contact.email}
          </a>
          <a
            href={siteConfig.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8F4EC]"
          >
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

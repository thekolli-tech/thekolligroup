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
          ? "clip-path 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
          : "clip-path 0.45s cubic-bezier(0.22, 1, 0.36, 1), visibility 0s 0.45s",
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0B1120] px-6 py-6 text-[#FFFFFF]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C99A3D]">
          {siteConfig.legalName}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#FFFFFF]/30 px-5 font-body text-sm font-medium text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B1120] transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>

      {/* Navigation Links */}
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
              className={`group flex items-baseline gap-4 border-b border-[#FFFFFF]/12 py-2.5 font-display text-2xl leading-tight no-underline transition-colors hover:text-[#C99A3D] ${
                isActive ? "font-bold text-[#C99A3D]" : "font-normal text-[#FFFFFF]"
              }`}
            >
              <span className="font-mono-tech text-xs text-[#94A3B8]">
                {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Contact Strip (Email Only) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/15 pt-4 font-mono-tech text-xs text-[#94A3B8]">
        <span>{siteConfig.tagline}</span>
        <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#FFFFFF]">
          {siteConfig.contact.email}
        </a>
      </div>
    </div>
  );
}

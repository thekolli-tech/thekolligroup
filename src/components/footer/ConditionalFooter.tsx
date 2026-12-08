"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Footer } from "./Footer";

export function ConditionalFooter() {
  const pathname = usePathname();

  if (
    pathname?.startsWith("/app") ||
    pathname?.startsWith("/products/technologies") ||
    pathname?.startsWith("/products/rituals")
  ) {
    return null;
  }

  return <Footer />;
}

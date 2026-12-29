import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Instrument_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { ConditionalFooter } from "@/components/footer/ConditionalFooter";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { constructMetadata, getOrganizationJsonLd, getWebSiteJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rega-fallback",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = constructMetadata();

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = getOrganizationJsonLd();
  const webSiteJsonLd = getWebSiteJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <link rel="icon" href={siteConfig.logoPath} />
      </head>
      <body className="m-0 p-0 flex min-h-screen flex-col antialiased selection:bg-[#D4A359] selection:text-[#09090B]">
        <ScrollProgressBar />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#D4A359] focus:text-[#09090B] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-sm"
        >
          Skip to content
        </a>

        <Suspense fallback={null}>
          <Navbar />
        </Suspense>

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Suspense fallback={null}>
          <ConditionalFooter />
        </Suspense>
      </body>
    </html>
  );
}

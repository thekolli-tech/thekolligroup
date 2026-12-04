import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { ConditionalFooter } from "@/components/footer/ConditionalFooter";
import { constructMetadata, getOrganizationJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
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
  themeColor: "#F8F4EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = getOrganizationJsonLd();

  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href={siteConfig.logoPath} />
      </head>
      <body className="m-0 p-0 flex min-h-screen flex-col antialiased selection:bg-[#8E1B22] selection:text-[#F8F4EC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#8E1B22] focus:text-[#F8F4EC] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-sm"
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

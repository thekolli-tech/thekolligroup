import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function constructMetadata({
  title,
  description = siteConfig.description,
  path = "",
  image = siteConfig.logoPath,
}: MetadataProps = {}): Metadata {
  const fullTitle = title
    ? `${title} — ${siteConfig.legalName}`
    : `${siteConfig.legalName} — ${siteConfig.tagline}`;
  const url = `${siteConfig.domain}${path}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteConfig.domain),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.legalName,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${siteConfig.legalName} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
      creator: "@thekolli",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    legalName: siteConfig.legalName,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}${siteConfig.logoPath}`,
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.contact.phone,
        contactType: "customer service",
        email: siteConfig.contact.email,
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Enterprise Software",
      "Artificial Intelligence",
      "Cybersecurity",
      "Proprietary Software Products",
      "Technology Services",
    ],
    slogan: siteConfig.tagline,
  };
}

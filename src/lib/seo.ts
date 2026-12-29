import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
}

const DEFAULT_KEYWORDS = [
  "THEKOLLI GROUP",
  "Enterprise Software Engineering",
  "Artificial Intelligence Consulting",
  "Custom AI Agents",
  "RAG & LLM Systems",
  "Cybersecurity & Zero-Trust Architecture",
  "Cloud Infrastructure",
  "Digital Marketing SEO GEO",
  "Web and Mobile Application Development",
];

export function constructMetadata({
  title,
  description = siteConfig.description,
  path = "",
  image = siteConfig.logoPath,
  keywords = DEFAULT_KEYWORDS,
}: MetadataProps = {}): Metadata {
  const fullTitle = title
    ? `${title} — ${siteConfig.legalName}`
    : `${siteConfig.legalName} — ${siteConfig.tagline}`;
  const url = `${siteConfig.domain}${path}`;

  return {
    title: fullTitle,
    description,
    keywords,
    authors: [{ name: siteConfig.legalName, url: siteConfig.domain }],
    creator: siteConfig.legalName,
    publisher: siteConfig.legalName,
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
      creator: "@thekolligroup",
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
    sameAs: [
      siteConfig.links.instagram,
      siteConfig.links.x,
      siteConfig.links.facebook,
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: siteConfig.contact.email,
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Enterprise Software",
      "Artificial Intelligence",
      "Custom AI Agents",
      "Retrieval-Augmented Generation",
      "Cybersecurity",
      "Cloud Infrastructure",
      "Generative Engine Optimization",
    ],
    slogan: siteConfig.tagline,
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.legalName,
    url: siteConfig.domain,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
  };
}

export function getFaqJsonLd(
  items: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getBlogJsonLd(
  posts: Array<{ slug: string; title: string; excerpt: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.legalName} Blog`,
    url: `${siteConfig.domain}/blogs`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${siteConfig.domain}/blogs#${post.slug}`,
      author: {
        "@type": "Organization",
        name: siteConfig.legalName,
      },
    })),
  };
}

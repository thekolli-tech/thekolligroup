/**
 * Central site configuration for THEKOLLI Technologies
 */

export const siteConfig = {
  name: "THEKOLLI",
  legalName: "THEKOLLI Technologies",
  founder: "Charan Teja Kolli",
  tagline: "Engineering what comes next.",
  positioning: "Global technology company",
  businessModel: "Hybrid — proprietary products and technology services",
  description:
    "THEKOLLI Technologies is an independent global technology company combining enterprise software, artificial intelligence, cybersecurity, and digital growth into one cohesive engineering practice.",
  metadataYear: "2026",
  logoPath: "/brand/thekolli-logo.png",

  // Domains and URLs
  domain: "https://thekolli.com",
  canonicalUrl: "https://thekolli.com",

  // Verified Contact Details (Email only)
  contact: {
    email: "thekolli.in@gmail.com",
    inquiriesEmail: "thekolli.in@gmail.com",
    careersEmail: "thekolli.in@gmail.com",
    address: {
      country: "India",
      coverage: "Operating globally across international time zones",
    },
  },

  // Social & external links
  links: {
    linkedin: "https://www.linkedin.com/company/thekolli",
    github: "https://github.com/thekolli-tech",
    x: "https://x.com/thekolli",
  },

  // Products status
  products: {
    status: "Launching Soon",
    headline: "Launching Soon.",
    summary:
      "Our proprietary software products are currently in development. Details will be shared as they are ready for release.",
  },
} as const;

export type SiteConfig = typeof siteConfig;

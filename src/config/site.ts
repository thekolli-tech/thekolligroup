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
    "THEKOLLI Technologies is an independent global technology company. We combine software engineering, artificial intelligence, cybersecurity, digital growth and business technology, and we treat them as one woven system.",
  metadataYear: "2026",
  logoPath: "/brand/thekolli-logo.png",

  // Domains and URLs (unchanged)
  domain: "https://thekolli.com",
  canonicalUrl: "https://thekolli.com",

  // Verified Contact Details
  contact: {
    email: "thekolli.in@gmail.com",
    inquiriesEmail: "thekolli.in@gmail.com",
    careersEmail: "thekolli.in@gmail.com",
    phone: "+91 6366850605",
    whatsapp: "https://wa.me/916366850605",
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
    whatsapp: "https://wa.me/916366850605",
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

/**
 * Central site configuration for THEKOLLI Technologies
 */

export const siteConfig = {
  name: "THEKOLLI",
  legalName: "THEKOLLI GROUP",
  founder: "Charan Teja Kolli",
  tagline: "Engineering what comes next.",
  positioning: "Global multi-domain group",
  businessModel: "Hybrid — proprietary brands, products, and technology services",
  description:
    "THEKOLLI GROUP is an independent global group operating across technology platforms, enterprise software, artificial intelligence, cybersecurity, and botanical personal care.",
  heroSupportingCopy:
    "We build enduring ventures across enterprise technology and botanical personal care—combining architectural rigor with thoughtful craft.",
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

  // Products status (Day 2: Coming Soon, no internal product disclosure)
  products: {
    status: "COMING SOON",
    headline: "Something new is being engineered.",
    summary:
      "We are developing a portfolio of proprietary technology products designed to solve meaningful business and technology challenges.",
    subSummary:
      "Our next chapter is taking shape. More details will be revealed soon.",
  },
} as const;

export type SiteConfig = typeof siteConfig;

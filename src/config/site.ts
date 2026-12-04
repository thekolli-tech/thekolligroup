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
    "THEKOLLI Technologies is a global technology company operating across Enterprise Software, Artificial Intelligence, and Cybersecurity—delivering proprietary products and specialized technology services.",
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

  // Proprietary Product (distinct from company divisions)
  products: {
    tkBusinessSuite: {
      name: "TK Business Suite",
      category: "Proprietary Product",
      tagline: "Integrated business software engineered by THEKOLLI Technologies.",
      summary:
        "TK Business Suite is THEKOLLI Technologies’ proprietary software product for business operations. Architecture and release details are shared as they are confirmed.",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;

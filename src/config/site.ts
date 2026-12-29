/**
 * Central site configuration for THEKOLLI GROUP
 */

export const siteConfig = {
  name: "THEKOLLI",
  legalName: "THEKOLLI GROUP",
  founder: "Charan Teja Kolli",
  tagline: "Engineering what comes next.",
  positioning: "Global Technology Company",
  businessModel:
    "Hybrid — proprietary software platforms, applied AI, and bespoke engineering",
  description:
    "THEKOLLI GROUP is an independent global technology company engineering enterprise software platforms, applied artificial intelligence, and security-by-design digital infrastructure.",
  heroSupportingCopy:
    "We design and engineer resilient enterprise platforms, applied AI systems, and zero-trust cybersecurity infrastructure—built with architectural precision for global scale.",
  metadataYear: String(new Date().getFullYear()),
  logoPath: "/brand/thekolli-logo.png",

  // Domains and URLs (evergreen via env override with live fallback)
  domain:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://thekolligroup.vercel.app",
  canonicalUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://thekolligroup.vercel.app",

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
    instagram: "https://www.instagram.com/thekolligroup/",
    x: "https://x.com/thekolligroup",
    facebook: "https://www.facebook.com/profile.php?id=61594838945146",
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

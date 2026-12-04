export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const mainNavItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
    description: "THEKOLLI Technologies overview.",
  },
  {
    label: "About",
    href: "/about",
    description: "Identity, leadership, and hybrid operating model.",
  },
  {
    label: "Enterprise Software",
    href: "/enterprise-software",
    description: "Division 01 — Core systems and resilient software architecture.",
  },
  {
    label: "Artificial Intelligence",
    href: "/artificial-intelligence",
    description: "Division 02 — Applied AI and workflow automation.",
  },
  {
    label: "Cybersecurity",
    href: "/cybersecurity",
    description: "Division 03 — Digital trust and secure-by-design infrastructure.",
  },
  {
    label: "Products",
    href: "/products",
    description: "Proprietary software products — Launching Soon.",
  },
  {
    label: "Services",
    href: "/services",
    description: "Bespoke engineering, consulting, and technical delivery.",
  },
  {
    label: "Insights",
    href: "/insights",
    description: "Architectural notes and engineering perspectives.",
  },
  {
    label: "Careers",
    href: "/careers",
    description: "Collaborate with THEKOLLI Technologies.",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Start a conversation across any time zone.",
  },
];

export const footerNavItems = {
  divisions: [
    { label: "Enterprise Software", href: "/enterprise-software" },
    { label: "Artificial Intelligence", href: "/artificial-intelligence" },
    { label: "Cybersecurity", href: "/cybersecurity" },
  ],
  company: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
  ],
};

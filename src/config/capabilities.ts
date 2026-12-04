export interface DivisionItem {
  id: string;
  index: string;
  href: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
}

export const divisionsData: DivisionItem[] = [
  {
    id: "enterprise-software",
    index: "01",
    href: "/enterprise-software",
    title: "Enterprise Software",
    subtitle: "Architectural systems engineered for sustained operational load.",
    description:
      "We design and build core enterprise platforms, distributed backend services, APIs, and modern operational systems with strict interface contracts and long-term maintainability.",
    capabilities: [
      "Core Business & Operational Platforms",
      "Distributed Backend & API Engineering",
      "Legacy System Modernization",
      "High-Availability Cloud Architecture",
    ],
  },
  {
    id: "artificial-intelligence",
    index: "02",
    href: "/artificial-intelligence",
    title: "Artificial Intelligence",
    subtitle: "Applied intelligence with deterministic boundaries.",
    description:
      "We engineer practical AI systems, structured reasoning pipelines, and automated workflows that integrate cleanly into real business processes with measurable oversight.",
    capabilities: [
      "Applied AI & Reasoning Pipelines",
      "Intelligent Process Automation",
      "Domain-Specific Knowledge Systems",
      "Human-in-the-Loop Orchestration",
    ],
  },
  {
    id: "cybersecurity",
    index: "03",
    href: "/cybersecurity",
    title: "Cybersecurity",
    subtitle: "Digital trust designed in from the first architectural line.",
    description:
      "Protection is an engineering property, not an afterthought. We build identity boundaries, access governance, encryption standards, and resilient infrastructure.",
    capabilities: [
      "Secure-by-Design System Architecture",
      "Identity & Role-Based Access Governance",
      "Infrastructure & Application Hardening",
      "Auditability & Data Protection",
    ],
  },
];

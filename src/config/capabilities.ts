export interface DisciplineItem {
  id: string;
  index: string;
  shortLabel: string;
  splitTitle: string;
  title: string;
  summary: string;
  description: string;
  focusAreas: string[];
  patternClass: "p0" | "p1" | "p2" | "p3" | "p4";
}

export const disciplinesData: DisciplineItem[] = [
  {
    id: "software-engineering",
    index: "01",
    shortLabel: "Software",
    splitTitle: "Software|Engineering",
    title: "Software Engineering",
    summary: "Systems built to carry real work, layer by layer.",
    description:
      "Custom web platforms, distributed backend services, APIs, and enterprise applications engineered for clarity, maintainability, and sustained operational load.",
    focusAreas: [
      "Custom Web & Cloud Platforms",
      "Distributed Backend & APIs",
      "Legacy Modernization",
      "Type-Safe Architecture",
    ],
    patternClass: "p0",
  },
  {
    id: "ai-automation",
    index: "02",
    shortLabel: "AI",
    splitTitle: "AI &|Automation",
    title: "Artificial Intelligence & Automation",
    summary: "Models and workflows that take repeated work off people.",
    description:
      "Practical AI systems, structured reasoning pipelines, and automated workflows that integrate cleanly into business operations with human oversight.",
    focusAreas: [
      "Applied AI & Reasoning",
      "Workflow Automation",
      "Conversational Agents",
      "Data Synthesis",
    ],
    patternClass: "p1",
  },
  {
    id: "cybersecurity",
    index: "03",
    shortLabel: "Security",
    splitTitle: "Cyber-|security",
    title: "Cybersecurity & Digital Trust",
    summary: "Protection designed in from the first line.",
    description:
      "Access governance, encryption boundaries, auditability, and resilient infrastructure built into every layer from the initial architecture.",
    focusAreas: [
      "Secure-by-Design Architecture",
      "Identity & Access Governance",
      "Infrastructure Hardening",
      "Auditability & Data Trust",
    ],
    patternClass: "p2",
  },
  {
    id: "digital-marketing",
    index: "04",
    shortLabel: "Creative",
    splitTitle: "Digital|Marketing",
    title: "Digital Marketing & Creative",
    summary: "Brand, content and growth shaped as one story.",
    description:
      "Brand systems, editorial design, technical SEO, and performance acquisition united so your digital presence communicates authority and drives growth.",
    focusAreas: [
      "Brand & Editorial Design",
      "Technical SEO",
      "Performance Campaigns",
      "Conversion Systems",
    ],
    patternClass: "p3",
  },
  {
    id: "it-consulting",
    index: "05",
    shortLabel: "Consulting",
    splitTitle: "IT|Consulting",
    title: "IT Consulting & Business Solutions",
    summary: "Clear technology decisions, honestly advised.",
    description:
      "Architecture evaluation, toolchain consolidation, and technology roadmapping aligned directly with operational priorities.",
    focusAreas: [
      "Technology Strategy",
      "Systems Integration",
      "Cloud Advisory",
      "Operational Clarity",
    ],
    patternClass: "p4",
  },
];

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

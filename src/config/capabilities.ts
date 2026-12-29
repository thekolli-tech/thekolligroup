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

export type OfficialDivision =
  | "Enterprise Software"
  | "Artificial Intelligence"
  | "Cybersecurity";

export interface ServiceOffering {
  number: string;
  title: string;
  division: OfficialDivision;
  category:
    | "AI & Intelligence"
    | "Software & Cloud"
    | "Growth & Digital"
    | "Security & Infrastructure"
    | "Operations & Trade";
  items: string[];
}

export const servicesCatalog: ServiceOffering[] = [
  {
    number: "01",
    title: "AI Strategy, Consulting & Product Planning",
    division: "Artificial Intelligence",
    category: "AI & Intelligence",
    items: [
      "AI strategy, opportunity assessment and implementation roadmaps",
      "AI readiness assessments, solution architecture and technical consulting",
      "AI product strategy, proof-of-concept development and feasibility planning",
      "Technology consulting, digital transformation and IT project management",
    ],
  },
  {
    number: "02",
    title: "Custom AI Agents & Multi-Agent Systems",
    division: "Artificial Intelligence",
    category: "AI & Intelligence",
    items: [
      "Custom AI agents for business operations and customer-facing workflows",
      "Autonomous and multi-agent systems for coordinated task execution",
      "Conversational AI, virtual assistants and intelligent chatbots",
      "Agent orchestration, tool integration, task routing and human-in-the-loop workflows",
    ],
  },
  {
    number: "03",
    title: "AI Automation & Business Process Automation",
    division: "Artificial Intelligence",
    category: "AI & Intelligence",
    items: [
      "Workflow automation across business applications, teams and data sources",
      "Enterprise process automation and intelligent document processing",
      "CRM, ERP, helpdesk and third-party system integrations",
      "Automated reporting, notifications, approvals and operational workflows",
    ],
  },
  {
    number: "04",
    title: "Custom LLM Development, RAG & Knowledge Systems",
    division: "Artificial Intelligence",
    category: "AI & Intelligence",
    items: [
      "Custom large language model (LLM) application development and fine-tuning",
      "Retrieval-Augmented Generation (RAG) solutions for enterprise knowledge",
      "Private knowledge assistants for policies, documents and internal data",
      "Enterprise search, document understanding and source-grounded question answering",
    ],
  },
  {
    number: "05",
    title: "AI-Powered Software & Application Development",
    division: "Enterprise Software",
    category: "Software & Cloud",
    items: [
      "Custom software and enterprise application development",
      "AI-powered web platforms, portals and business applications",
      "Mobile application development and API development",
      "Customer-facing AI features, internal tools and SaaS product development",
      "UI/UX design, prototyping, testing, deployment and ongoing enhancement",
    ],
  },
  {
    number: "06",
    title: "Multimodal AI, Computer Vision & Predictive Intelligence",
    division: "Artificial Intelligence",
    category: "AI & Intelligence",
    items: [
      "Computer vision for image and video analysis",
      "Multimodal AI combining text, image, audio and video inputs",
      "Voice-enabled applications, speech interfaces and conversational systems",
      "Machine learning, predictive analytics and intelligent data analysis",
    ],
  },
  {
    number: "07",
    title: "Enterprise AI Integration & Legacy Modernization",
    division: "Enterprise Software",
    category: "Software & Cloud",
    items: [
      "AI integration with existing enterprise software and databases",
      "Legacy application modernization and system interoperability",
      "Enterprise AI orchestration across departments and platforms",
      "Data pipelines, API integration and scalable system architecture",
    ],
  },
  {
    number: "08",
    title: "AI Security, Testing & Responsible AI",
    division: "Cybersecurity",
    category: "Security & Infrastructure",
    items: [
      "AI security reviews, vulnerability assessments and red-team testing",
      "LLM and AI application safety testing",
      "Prompt-injection, data-leakage and access-control risk assessments",
      "AI governance, privacy controls and responsible deployment guidance",
    ],
  },
  {
    number: "09",
    title: "Private AI Infrastructure, Cloud & Model Optimization",
    division: "Cybersecurity",
    category: "Security & Infrastructure",
    items: [
      "Private AI deployment and infrastructure planning",
      "Cloud architecture, deployment and infrastructure management",
      "Model optimization for performance, latency and operating cost",
      "AI hosting, monitoring, scaling, maintenance and technical support",
    ],
  },
  {
    number: "10",
    title: "Website, Web Application & Mobile Development",
    division: "Enterprise Software",
    category: "Software & Cloud",
    items: [
      "Corporate websites, landing pages and e-commerce websites",
      "Custom web applications, dashboards and customer portals",
      "Android and iOS mobile application development",
      "Responsive design, UI/UX, website maintenance and performance optimization",
    ],
  },
  {
    number: "11",
    title: "Digital Marketing, SEO & GEO",
    division: "Enterprise Software",
    category: "Growth & Digital",
    items: [
      "Search Engine Optimization (SEO) and technical SEO",
      "Generative Engine Optimization (GEO) for visibility across AI-powered search and answer experiences",
      "Social media strategy, management and content support",
      "Google Ads, Meta Ads, campaign management and conversion optimization",
      "Lead generation, landing pages, analytics and online brand development",
    ],
  },
  {
    number: "12",
    title: "IT Infrastructure, Integration & Technical Support",
    division: "Cybersecurity",
    category: "Security & Infrastructure",
    items: [
      "IT infrastructure planning, setup and management",
      "Cloud migration and cloud solution implementation",
      "Network, system and endpoint support",
      "Software deployment, system integration and ongoing maintenance",
      "IT helpdesk and technical troubleshooting",
    ],
  },
  {
    number: "13",
    title: "Cybersecurity, Privacy & Compliance Support",
    division: "Cybersecurity",
    category: "Security & Infrastructure",
    items: [
      "Cybersecurity assessments and security audits",
      "Vulnerability identification and remediation guidance",
      "Data protection, access management and security hardening",
      "Compliance readiness support for applicable standards and regulations",
    ],
  },
  {
    number: "14",
    title: "Business Process & Trade Support",
    division: "Enterprise Software",
    category: "Operations & Trade",
    items: [
      "Business process coordination and operational assistance",
      "Export and import documentation support",
      "Data, document and records management",
      "Administrative and process support for business teams",
    ],
  },
];

export const deliverySteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand business goals, current systems, users, and operational challenges.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Define the solution, architecture, delivery plan, scope, and success measures.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Develop, integrate, test, and refine the solution with the right people and technologies.",
  },
  {
    step: "04",
    title: "Deploy & Improve",
    description:
      "Launch, monitor, support, and continuously optimize for performance and business value.",
  },
] as const;

export const industriesList = [
  "Technology Companies",
  "Professional Services",
  "Healthcare",
  "Recruitment",
  "Manufacturing",
  "Logistics",
  "Retail",
  "Education",
] as const;

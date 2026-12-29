export interface WhyUsPillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const whyUsPillars: WhyUsPillar[] = [
  {
    number: "01",
    title: "Architecture Before Code",
    summary: "Every engagement starts with system boundaries and clear contracts.",
    detail:
      "We do not rush into fragile prototypes. We map data flows, security boundaries, failure modes, and integration contracts first so systems remain maintainable at scale.",
  },
  {
    number: "02",
    title: "Hybrid Product & Service DNA",
    summary: "Engineered like a product company, delivered as a partner.",
    detail:
      "Because THEKOLLI GROUP builds proprietary software platforms alongside client engagements, our teams bring product-grade rigor, testing discipline, and long-term ownership.",
  },
  {
    number: "03",
    title: "Practical, Observable AI",
    summary: "Applied intelligence built for measurable operational impact.",
    detail:
      "From custom RAG and multi-agent workflows to private model optimization, our AI systems include human-in-the-loop controls, source grounding, and red-team security testing.",
  },
  {
    number: "04",
    title: "Security-by-Design",
    summary: "Zero-trust governance embedded from the first commit.",
    detail:
      "Access control, encryption boundaries, prompt-injection defense, and compliance readiness are engineered into every layer rather than patched after launch.",
  },
  {
    number: "05",
    title: "Full-Spectrum Execution",
    summary: "14 specialized practices under one unified engineering group.",
    detail:
      "From custom web/mobile apps and enterprise modernization to cloud infrastructure, SEO/GEO growth, and trade process automation—you work with one cohesive team.",
  },
  {
    number: "06",
    title: "Global Time-Zone Alignment",
    summary: "Built in India, collaborating seamlessly worldwide.",
    detail:
      "We work directly with organizations across North America, Europe, the Middle East, and Asia-Pacific with structured asynchronous documentation and overlapping live hours.",
  },
];

export interface BlogPost {
  slug: string;
  category: "Enterprise Software" | "Artificial Intelligence" | "Cybersecurity" | "Growth & GEO";
  readTime: string;
  title: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "designing-resilient-enterprise-platforms",
    category: "Enterprise Software",
    readTime: "5 min read",
    title: "Designing Resilient Enterprise Platforms That Outlast Framework Cycles",
    excerpt:
      "Why strict interface contracts, modular domain boundaries, and clean data models matter more than chasing every new frontend or backend trend.",
    sections: [
      {
        heading: "Separate Business Logic from Infrastructure",
        paragraphs: [
          "Enterprise software often fails when core business rules become tightly coupled to specific UI frameworks, third-party APIs, or database drivers. When those dependencies change, teams face costly rewrites.",
          "At THEKOLLI GROUP, we structure platforms around explicit service interfaces, typed schemas, and clear domain boundaries so infrastructure can evolve independently.",
        ],
      },
      {
        heading: "Observability & Predictable Delivery",
        paragraphs: [
          "Resilience is not just uptime—it is knowing why a system behaved a certain way. Structured audit logs, deterministic state transitions, and automated validation keep operational teams in control.",
        ],
      },
    ],
  },
  {
    slug: "production-rag-and-multi-agent-systems",
    category: "Artificial Intelligence",
    readTime: "6 min read",
    title: "Moving Beyond Chatbots: Production RAG and Multi-Agent Workflows",
    excerpt:
      "How organizations turn scattered internal documents and disconnected SaaS tools into source-grounded, auditable AI execution pipelines.",
    sections: [
      {
        heading: "Source Grounding Over Generic Generation",
        paragraphs: [
          "Unbounded language models hallucinate when asked about proprietary policies or live operational data. Production Retrieval-Augmented Generation (RAG) pairs semantic indexing with strict access controls and citation tracking.",
        ],
      },
      {
        heading: "Human-in-the-Loop Orchestration",
        paragraphs: [
          "Multi-agent systems work best when each agent owns a narrow, verifiable task—routing approvals, validating structured payloads, and escalating edge cases to human operators.",
        ],
      },
    ],
  },
  {
    slug: "securing-ai-applications-and-enterprise-apis",
    category: "Cybersecurity",
    readTime: "5 min read",
    title: "Securing Enterprise AI: Prompt Injection, Data Leakage & Access Boundaries",
    excerpt:
      "Connecting LLMs to internal databases introduces new attack surfaces. Here is how red-teaming and zero-trust controls protect enterprise data.",
    sections: [
      {
        heading: "Least-Privilege Retrieval",
        paragraphs: [
          "An AI assistant should never retrieve documents the asking user is not authorized to view. Permission enforcement must happen at the retrieval layer before context ever reaches the model.",
        ],
      },
      {
        heading: "Continuous Red-Team Testing",
        paragraphs: [
          "Before deploying AI-enabled workflows, we run structured prompt-injection, data-exfiltration, and boundary tests alongside traditional API and infrastructure audits.",
        ],
      },
    ],
  },
  {
    slug: "generative-engine-optimization-geo-and-technical-seo",
    category: "Growth & GEO",
    readTime: "4 min read",
    title: "Technical SEO & Generative Engine Optimization (GEO) for Modern Brands",
    excerpt:
      "Search is shifting toward AI-synthesized answers. Clean semantic HTML, Schema.org JSON-LD, and authoritative content structure ensure lasting visibility.",
    sections: [
      {
        heading: "Structured Data as a Foundation",
        paragraphs: [
          "Search engines and AI answer engines rely on unambiguous entity relationships—Organization, Service, FAQPage, and BlogPosting schemas—paired with fast, accessible page architecture.",
        ],
      },
      {
        heading: "Evergreen Content Over Short-Term Hacks",
        paragraphs: [
          "Combining technical performance, canonical hygiene, and clear answers to real buyer questions creates compounding organic visibility that endures across algorithm updates.",
        ],
      },
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const faqItems: FaqItem[] = [
  {
    category: "Company & Model",
    question: "What does THEKOLLI GROUP specialize in?",
    answer:
      "THEKOLLI GROUP is an independent global technology company operating across three core divisions—Enterprise Software, Artificial Intelligence, and Cybersecurity—delivering both proprietary software platforms and 14 specialized technology services.",
  },
  {
    category: "Services",
    question: "Which services can organizations engage THEKOLLI GROUP to deliver?",
    answer:
      "We deliver AI strategy & consulting, custom AI agents & multi-agent systems, workflow & business process automation, custom LLM & RAG knowledge systems, AI-powered software, multimodal & computer vision solutions, legacy modernization, AI security & red-teaming, private AI cloud optimization, web & mobile applications, digital marketing (SEO & GEO), IT infrastructure & technical support, cybersecurity & compliance readiness, and business process & trade support.",
  },
  {
    category: "Delivery",
    question: "How does your 4-stage delivery process work?",
    answer:
      "Every engagement follows four clear phases: 01 Discover (goals, systems, and operational challenges), 02 Design (solution architecture, scope, and success measures), 03 Build (development, integration, and testing), and 04 Deploy & Improve (launch, monitoring, and ongoing optimization).",
  },
  {
    category: "AI & Security",
    question: "How do you protect proprietary company data in AI and LLM projects?",
    answer:
      "We design AI systems with private deployment options, strict role-based access controls at the retrieval layer, data-leakage and prompt-injection testing, and zero training on your confidential enterprise data.",
  },
  {
    category: "Products",
    question: "When will THEKOLLI GROUP proprietary products launch?",
    answer:
      "Our proprietary software platforms are currently in active engineering (Coming Soon). Organizations interested in early access or strategic partnerships can reach out directly via our Contact page.",
  },
  {
    category: "Collaboration",
    question: "Do you work with clients outside India?",
    answer:
      "Yes. While headquartered in India, THEKOLLI GROUP collaborates with organizations internationally across North America, Europe, the Middle East, and Asia-Pacific, aligning with your preferred time zone.",
  },
  {
    category: "Industries",
    question: "Which industries do you support?",
    answer:
      "We tailor our engineering, AI, and digital growth solutions for technology companies, professional services, healthcare, recruitment, manufacturing, logistics, retail, education, and other enterprise organizations.",
  },
  {
    category: "Getting Started",
    question: "How can we start a project or inquiry with THEKOLLI GROUP?",
    answer:
      "You can submit your requirements through our Contact page or email us directly at thekolli.in@gmail.com. Our team reviews every inquiry and responds directly.",
  },
];

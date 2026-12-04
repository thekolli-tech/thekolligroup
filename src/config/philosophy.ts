export interface EngineeringStation {
  number: string;
  title: string;
  summary: string;
  detail: string;
  align: "left" | "right";
  topPercent: number;
}

export const engineeringStations: EngineeringStation[] = [
  {
    number: "01",
    title: "Architecture",
    summary: "We decide what carries the load before we decide how it looks.",
    detail:
      "Every system begins with clear boundaries, data integrity, and failure-mode analysis so visual craft rests on dependable structure.",
    align: "left",
    topPercent: 16,
  },
  {
    number: "02",
    title: "Precision",
    summary: "Behaviour is specified, then checked against the specification.",
    detail:
      "Strict contracts, automated verification, and disciplined type systems eliminate ambiguity between intention and production behaviour.",
    align: "right",
    topPercent: 39,
  },
  {
    number: "03",
    title: "Research",
    summary: "We test ideas in small experiments before we promise them.",
    detail:
      "New architectures, AI models, and automation patterns are benchmarked in isolated prototypes under realistic constraints before adoption.",
    align: "left",
    topPercent: 62,
  },
  {
    number: "04",
    title: "Practical innovation",
    summary: "New methods earn their place only when they help the client.",
    detail:
      "We adopt emerging technology for measurable operational clarity, speed, and resilience—never for novelty alone.",
    align: "right",
    topPercent: 84,
  },
];

export interface InsightArticle {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  body: string[];
  featured?: boolean;
}

export const insightsData: InsightArticle[] = [
  {
    slug: "jacquard-loom-and-systems",
    tag: "Systems Thinking",
    title: "The loom that taught machines to follow patterns",
    excerpt:
      "The Jacquard loom controlled woven designs with punched cards, an early step toward programmable machines. It is where we start when we explain how we think about systems.",
    body: [
      "Long before silicon processors, the Jacquard loom demonstrated that complex, repeatable structure emerges when separate threads are governed by an explicit, readable specification.",
      "Modern enterprise technology often fails because software, AI, security, and brand are treated as unrelated vendors. When we engineer a platform at THEKOLLI, we treat every discipline as a thread in one coherent weave.",
    ],
    featured: true,
  },
  {
    slug: "trust-as-design-decision",
    tag: "Cybersecurity",
    title: "Trust is a design decision",
    excerpt:
      "Protection cannot be bolted onto a finished interface. Data boundaries, permission models, and auditability belong in the first architectural sketch.",
    body: [
      "Every user interaction implies a contract of reliability and discretion. Designing for digital trust means minimizing unnecessary data exposure, enforcing strict role boundaries, and making system behaviour transparent and verifiable.",
    ],
  },
  {
    slug: "automation-worth-keeping",
    tag: "AI & Automation",
    title: "Automation worth keeping",
    excerpt:
      "The best automation quietly removes repetitive friction while keeping human judgment in command of critical decisions.",
    body: [
      "Autonomous workflows only endure when they are observable, predictable, and easy to override. We build AI-assisted processes around real operational bottlenecks rather than spectacle.",
    ],
  },
];

import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { DivisionPageView, type DivisionPageData } from "@/components/sections/DivisionPageView";

const data: DivisionPageData = {
  index: "01",
  id: "enterprise-software",
  title: "Enterprise Software",
  subtitle: "Architectural systems engineered for sustained operational load.",
  positioning:
    "Our Enterprise Software division designs and builds custom software platforms, business applications, and distributed backend architectures that remain maintainable and scalable as organizations grow.",
  capabilities: [
    {
      title: "Custom Software Engineering",
      detail: "Bespoke applications, domain-driven backend services, and type-safe web platforms built for long-term clarity.",
    },
    {
      title: "Enterprise Applications",
      detail: "Operational portals, internal tooling, and workflow software tailored to complex organizational hierarchies.",
    },
    {
      title: "Business Platforms",
      detail: "Multi-tenant platforms, customer portals, and modular software foundations designed for reliable daily operations.",
    },
    {
      title: "Digital Transformation",
      detail: "Structured modernization of fragmented spreadsheets and manual processes into unified digital systems.",
    },
    {
      title: "System Integrations",
      detail: "Clean API layers, event pipelines, and interoperability connecting ERPs, CRMs, and third-party services.",
    },
    {
      title: "Scalable Software Architecture",
      detail: "Resilient data modeling, caching boundaries, and cloud-ready deployment architectures built for growth.",
    },
  ],
  problemsAddressed: [
    {
      problem: "Disconnected systems and manual handoffs",
      solution: "We unify fragmented tools through strict API contracts and centralized operational workflows.",
    },
    {
      problem: "Brittle legacy software slowing delivery",
      solution: "We modernize legacy codebases incrementally, isolating high-risk modules without disrupting operations.",
    },
    {
      problem: "Off-the-shelf tools that do not fit real workflows",
      solution: "We engineer custom business platforms modeled directly around your organization's operational rules.",
    },
    {
      problem: "Architecture that fails under growing load",
      solution: "We design predictable, well-tested backend services with clear observability and clean boundaries.",
    },
  ],
  engineeringApproach: [
    {
      step: "01",
      title: "Domain & System Blueprinting",
      detail: "Mapping data flows, integration points, and failure modes before writing application code.",
    },
    {
      step: "02",
      title: "Modular, Type-Safe Implementation",
      detail: "Building clean interfaces and reusable modules so teams can evolve features safely over time.",
    },
    {
      step: "03",
      title: "Verification & Operational Readiness",
      detail: "Automated testing, performance profiling, and clean deployment pipelines from day one.",
    },
  ],
  engagementAreas: [
    "Custom web platforms and enterprise portals",
    "Core business application engineering",
    "Legacy system modernization and migration",
    "API architecture and third-party integrations",
    "Technical architecture review and roadmapping",
  ],
  ctaLabel: "Discuss Enterprise Software",
  nextDivision: {
    label: "Next: Artificial Intelligence",
    href: "/artificial-intelligence",
  },
};

export const metadata: Metadata = constructMetadata({
  title: data.title,
  description: data.positioning,
  path: "/enterprise-software",
});

export default function EnterpriseSoftwarePage() {
  return <DivisionPageView data={data} />;
}

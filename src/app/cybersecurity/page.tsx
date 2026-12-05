import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { DivisionPageView, type DivisionPageData } from "@/components/sections/DivisionPageView";

const data: DivisionPageData = {
  index: "03",
  id: "cybersecurity",
  title: "Cybersecurity",
  subtitle: "Digital trust designed in from the first architectural line.",
  positioning:
    "Our Cybersecurity division treats protection as a foundational engineering property—building secure application architectures, identity boundaries, and resilient infrastructure practices.",
  capabilities: [
    {
      title: "Application Security",
      detail: "Hardening web applications, APIs, and authentication flows against common and emerging threats.",
    },
    {
      title: "Secure Software Engineering",
      detail: "Integrating least-privilege access, input validation, and safe secrets handling into the build lifecycle.",
    },
    {
      title: "Infrastructure Security",
      detail: "Network segmentation, cloud configuration hardening, and endpoint protection planning.",
    },
    {
      title: "Security Assessments",
      detail: "Structured architecture reviews, vulnerability identification, and prioritized remediation guidance.",
    },
    {
      title: "Security Architecture",
      detail: "Designing role-based access governance, encryption boundaries, and auditable system logging.",
    },
    {
      title: "Risk Reduction",
      detail: "Practical privacy controls, AI safety testing, and compliance readiness support.",
    },
  ],
  problemsAddressed: [
    {
      problem: "Security bolted on after launch",
      solution: "We embed threat modeling and access boundaries directly into initial system design.",
    },
    {
      problem: "Over-permissioned accounts and weak session hygiene",
      solution: "Strict role-based access governance, token lifecycle controls, and clear audit logging.",
    },
    {
      problem: "Prompt-injection and data-leakage risks in AI tools",
      solution: "Targeted LLM safety testing, access-control checks, and isolation around sensitive data sources.",
    },
    {
      problem: "Unmapped cloud and application vulnerabilities",
      solution: "Clear technical reviews with actionable, prioritized remediation steps.",
    },
  ],
  engineeringApproach: [
    {
      step: "01",
      title: "Threat & Boundary Modeling",
      detail: "Mapping trust zones, data sensitivity, and exposure surfaces across applications and infrastructure.",
    },
    {
      step: "02",
      title: "Defense-in-Depth Hardening",
      detail: "Applying layered controls across identity, transport, storage, and runtime environments.",
    },
    {
      step: "03",
      title: "Verification & Ongoing Governance",
      detail: "Structured security reviews, auditability, and practical guidance for engineering teams.",
    },
  ],
  engagementAreas: [
    "Application and API security reviews",
    "Secure-by-design system architecture",
    "AI and LLM security risk assessments",
    "Cloud and infrastructure hardening",
    "Data protection and compliance readiness support",
  ],
  ctaLabel: "Discuss Cybersecurity",
  nextDivision: {
    label: "Explore Products",
    href: "/products",
  },
};

export const metadata: Metadata = constructMetadata({
  title: data.title,
  description: data.positioning,
  path: "/cybersecurity",
});

export default function CybersecurityPage() {
  return <DivisionPageView data={data} />;
}

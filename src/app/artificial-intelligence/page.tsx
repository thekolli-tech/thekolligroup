import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { DivisionPageView, type DivisionPageData } from "@/components/sections/DivisionPageView";

const data: DivisionPageData = {
  index: "02",
  id: "artificial-intelligence",
  title: "Artificial Intelligence",
  subtitle: "Applied intelligence with deterministic boundaries.",
  positioning:
    "Our Artificial Intelligence division builds practical AI-powered applications, intelligent automation workflows, and domain-grounded agent systems that integrate cleanly into real business operations.",
  capabilities: [
    {
      title: "Applied AI Engineering",
      detail: "Production-grade LLM and machine learning integrations engineered for accuracy, latency, and cost control.",
    },
    {
      title: "AI-Powered Applications",
      detail: "User-facing assistants, document intelligence tools, and adaptive software interfaces.",
    },
    {
      title: "Intelligent Automation",
      detail: "Automated triage, extraction, summarization, and approval routing across business workflows.",
    },
    {
      title: "AI Agents",
      detail: "Tool-using and multi-agent systems with explicit guardrails, structured outputs, and human oversight.",
    },
    {
      title: "Business Process Intelligence",
      detail: "Source-grounded RAG knowledge systems and operational analytics across internal documents and data.",
    },
    {
      title: "AI Integration",
      detail: "Embedding intelligence safely into existing enterprise software, databases, and helpdesk pipelines.",
    },
  ],
  problemsAddressed: [
    {
      problem: "Repetitive manual document and ticket processing",
      solution: "Structured extraction and routing pipelines that reduce manual review while preserving audit trails.",
    },
    {
      problem: "Unreliable AI prototypes that fail in production",
      solution: "Deterministic validation, evaluation harnesses, and fallback paths designed for real workloads.",
    },
    {
      problem: "Organizational knowledge locked in scattered files",
      solution: "Private, access-controlled RAG assistants grounded in verified internal policies and records.",
    },
    {
      problem: "Unclear AI ROI and disconnected experiments",
      solution: "Targeted feasibility planning and architecture aligned directly with measurable operational workflows.",
    },
  ],
  engineeringApproach: [
    {
      step: "01",
      title: "Use-Case & Feasibility Assessment",
      detail: "Identifying workflows where AI creates measurable leverage without introducing unnecessary risk.",
    },
    {
      step: "02",
      title: "Grounded Architecture & Guardrails",
      detail: "Combining retrieval, structured tool calling, and human-in-the-loop checkpoints.",
    },
    {
      step: "03",
      title: "Evaluation & Cost Optimization",
      detail: "Continuous quality checks, latency tuning, and model selection matched to workload complexity.",
    },
  ],
  engagementAreas: [
    "AI strategy and technical feasibility planning",
    "Custom AI agents and workflow automation",
    "Private RAG and enterprise knowledge assistants",
    "AI integration into existing software platforms",
    "Multimodal and predictive intelligence features",
  ],
  ctaLabel: "Discuss Applied AI",
  nextDivision: {
    label: "Next: Cybersecurity",
    href: "/cybersecurity",
  },
};

export const metadata: Metadata = constructMetadata({
  title: data.title,
  description: data.positioning,
  path: "/artificial-intelligence",
});

export default function ArtificialIntelligencePage() {
  return <DivisionPageView data={data} />;
}

"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    topic: "Enterprise Software",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please complete your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(
      `[${formData.topic}] Inquiry from ${formData.name}${formData.organization ? ` (${formData.organization})` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization || "N/A"}\nDiscipline: ${formData.topic}\n\n${formData.message}`
    );

    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="border border-[var(--ink)] p-8 md:p-10">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#A52E27]">
          Ready in Mail Client
        </span>
        <h3 className="mt-2 font-display text-3xl font-bold">
          Your message is prepared.
        </h3>
        <p className="mt-3 font-body text-base leading-relaxed text-[var(--ink)]/85">
          Your default mail client has been opened to send this inquiry directly to{" "}
          <strong>{siteConfig.contact.email}</strong>. You can also reach us immediately on WhatsApp at{" "}
          <a
            href={siteConfig.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#A52E27]"
          >
            {siteConfig.contact.phone}
          </a>.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFormData({
              name: "",
              email: "",
              organization: "",
              topic: "Enterprise Software",
              message: "",
            });
          }}
          className="tk-btn mt-6"
        >
          Prepare another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[var(--ink)] p-8 md:p-10 space-y-6"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#B77A50]">
          Direct Inquiry
        </span>
        <span className="font-mono-tech text-xs text-[#A52E27]">
          {siteConfig.contact.email}
        </span>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="border border-[#A52E27] bg-[#A52E27]/10 px-4 py-3 font-body text-sm text-[#A52E27]"
        >
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono-tech text-xs uppercase tracking-wider"
          >
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className="mt-2 w-full border border-[var(--border-subtle)] bg-transparent px-4 py-3 font-body text-base text-[var(--ink)] placeholder:text-[var(--ink)]/40 focus:border-[#A52E27] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono-tech text-xs uppercase tracking-wider"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@company.com"
            className="mt-2 w-full border border-[var(--border-subtle)] bg-transparent px-4 py-3 font-body text-base text-[var(--ink)] placeholder:text-[var(--ink)]/40 focus:border-[#A52E27] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-org"
            className="block font-mono-tech text-xs uppercase tracking-wider"
          >
            Organization
          </label>
          <input
            id="contact-org"
            type="text"
            value={formData.organization}
            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
            placeholder="Company or team name"
            className="mt-2 w-full border border-[var(--border-subtle)] bg-transparent px-4 py-3 font-body text-base text-[var(--ink)] placeholder:text-[var(--ink)]/40 focus:border-[#A52E27] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block font-mono-tech text-xs uppercase tracking-wider"
          >
            Discipline
          </label>
          <select
            id="contact-topic"
            value={formData.topic}
            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
            className="mt-2 w-full border border-[var(--border-subtle)] bg-[var(--bg)] px-4 py-3 font-body text-base text-[var(--ink)] focus:border-[#8E1B22] focus:outline-none"
          >
            <option value="Enterprise Software">Enterprise Software</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Products (Launching Soon)">Products (Launching Soon)</option>
            <option value="Technology Services">Technology Services</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono-tech text-xs uppercase tracking-wider"
        >
          Project or Inquiry *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us what you are building, automating, or looking to solve..."
          className="mt-2 w-full border border-[var(--border-subtle)] bg-transparent px-4 py-3 font-body text-base text-[var(--ink)] placeholder:text-[var(--ink)]/40 focus:border-[#A52E27] focus:outline-none"
        />
      </div>

      <button type="submit" className="tk-btn tk-btn-primary tk-btn-lg w-full sm:w-auto">
        Send inquiry &rarr;
      </button>
    </form>
  );
}

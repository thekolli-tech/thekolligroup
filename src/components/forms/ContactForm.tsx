"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  CONTACT_CONFIRMATION_BODY,
  CONTACT_CONFIRMATION_TITLE,
  contactSubmissionSchema,
  INQUIRY_TYPES,
  type InquiryTypeOption,
} from "@/lib/contact";

interface FormState {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  inquiryType: InquiryTypeOption;
  subject: string;
  message: string;
  website: string; // Honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  country: "",
  inquiryType: INQUIRY_TYPES[0],
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (formError) setFormError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormError("");
    const parsed = contactSubmissionSchema.safeParse(formData);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFormError("Please review the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.success) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data.error ||
            "We could not deliver your enquiry right now. Please try again."
        );
        return;
      }

      setIsSuccess(true);
    } catch {
      setFormError(
        "Unable to reach the contact service. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="tk-liquid-glass rounded-3xl p-8 md:p-10"
      >
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D4A359]">
          Enquiry Sent
        </span>
        <h3 className="mt-2 font-display text-3xl font-bold text-[#F5F5F7]">
          {CONTACT_CONFIRMATION_TITLE}
        </h3>
        <p className="mt-3 font-body text-base leading-relaxed text-[#A1A1AA]">
          {CONTACT_CONFIRMATION_BODY}
        </p>
        <button
          type="button"
          onClick={() => {
            setIsSuccess(false);
            setFormData(INITIAL_STATE);
            setFieldErrors({});
            setFormError("");
          }}
          className="tk-pill mt-6"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="tk-liquid-glass rounded-3xl p-8 md:p-10 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#B77A50]">
          Business Inquiry
        </span>
        <span className="font-mono-tech text-xs text-[#D4A359]">
          {siteConfig.contact.email}
        </span>
      </div>

      {/* Honeypot field for lightweight spam prevention */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-[#D4A359] bg-[#D4A359]/10 px-4 py-3 font-body text-sm text-[#D4A359]"
        >
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
          >
            Full Name *
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            maxLength={120}
            disabled={isSubmitting}
            value={formData.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "err-fullName" : undefined}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B]/75 px-4 py-3 font-body text-base text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
          />
          {fieldErrors.fullName && (
            <p id="err-fullName" className="mt-1.5 font-body text-xs text-[#D4A359]">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
          >
            Business Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={180}
            disabled={isSubmitting}
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "err-email" : undefined}
            placeholder="name@company.com"
            className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B]/75 px-4 py-3 font-body text-base text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
          />
          {fieldErrors.email && (
            <p id="err-email" className="mt-1.5 font-body text-xs text-[#D4A359]">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="contact-company"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
          >
            Company / Organization
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            maxLength={160}
            disabled={isSubmitting}
            value={formData.company}
            onChange={(e) => updateField("company", e.target.value)}
            aria-invalid={Boolean(fieldErrors.company)}
            aria-describedby={fieldErrors.company ? "err-company" : undefined}
            placeholder="Organization"
            className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B]/75 px-4 py-3 font-body text-base text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
          />
          {fieldErrors.company && (
            <p id="err-company" className="mt-1.5 font-body text-xs text-[#D4A359]">
              {fieldErrors.company}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            maxLength={40}
            disabled={isSubmitting}
            value={formData.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "err-phone" : undefined}
            placeholder="+1 / +91 ..."
            className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B]/75 px-4 py-3 font-body text-base text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
          />
          {fieldErrors.phone && (
            <p id="err-phone" className="mt-1.5 font-body text-xs text-[#D4A359]">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-country"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
          >
            Country
          </label>
          <input
            id="contact-country"
            name="country"
            type="text"
            maxLength={100}
            disabled={isSubmitting}
            value={formData.country}
            onChange={(e) => updateField("country", e.target.value)}
            aria-invalid={Boolean(fieldErrors.country)}
            aria-describedby={fieldErrors.country ? "err-country" : undefined}
            placeholder="Country"
            className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B]/75 px-4 py-3 font-body text-base text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
          />
          {fieldErrors.country && (
            <p id="err-country" className="mt-1.5 font-body text-xs text-[#D4A359]">
              {fieldErrors.country}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-inquiryType"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
          >
            Inquiry Type *
          </label>
          <select
            id="contact-inquiryType"
            name="inquiryType"
            required
            disabled={isSubmitting}
            value={formData.inquiryType}
            onChange={(e) =>
              updateField("inquiryType", e.target.value as InquiryTypeOption)
            }
            aria-invalid={Boolean(fieldErrors.inquiryType)}
            aria-describedby={
              fieldErrors.inquiryType ? "err-inquiryType" : undefined
            }
            className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B] px-4 py-3 font-body text-base text-[#F5F5F7] focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
          >
            {INQUIRY_TYPES.map((typeOption) => (
              <option key={typeOption} value={typeOption}>
                {typeOption}
              </option>
            ))}
          </select>
          {fieldErrors.inquiryType && (
            <p
              id="err-inquiryType"
              className="mt-1.5 font-body text-xs text-[#D4A359]"
            >
              {fieldErrors.inquiryType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={180}
            disabled={isSubmitting}
            value={formData.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "err-subject" : undefined}
            placeholder="Brief topic of your inquiry"
            className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B]/75 px-4 py-3 font-body text-base text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
          />
          {fieldErrors.subject && (
            <p id="err-subject" className="mt-1.5 font-body text-xs text-[#D4A359]">
              {fieldErrors.subject}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono-tech text-xs uppercase tracking-wider text-[#F5F5F7]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={4000}
          disabled={isSubmitting}
          value={formData.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "err-message" : undefined}
          placeholder="Tell us what you are building, automating, or looking to solve..."
          className="mt-2 w-full rounded-xl border border-[#F5F5F7]/20 bg-[#09090B]/75 px-4 py-3 font-body text-base text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:border-[#D4A359] focus:outline-none disabled:opacity-60"
        />
        {fieldErrors.message && (
          <p id="err-message" className="mt-1.5 font-body text-xs text-[#D4A359]">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md font-body text-xs leading-relaxed text-[#A1A1AA]">
          Information submitted through this form will be used solely by THEKOLLI Technologies to review and respond to your inquiry.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="tk-pill verm big shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Submit Inquiry Ã¢â€ â€™"}
        </button>
      </div>
    </form>
  );
}

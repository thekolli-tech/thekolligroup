import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = constructMetadata({
  title: "Contact",
  description:
    "Start a conversation with THEKOLLI Technologies across software engineering, AI automation, cybersecurity, digital marketing, and TK Business Suite.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="tk-wrap">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#A52E27]">
            Contact
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98]">
            Start a conversation.
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-[var(--ink)]/85">
            THEKOLLI works with businesses internationally. Tell us your time zone and what you want to build, secure, or scale.
          </p>
        </div>

        <div className="my-16 h-px bg-[var(--border-subtle)]" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[var(--ink)] p-8">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#B77A50]">
                Direct Channels
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold">
                Reach us directly
              </h2>

              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="font-mono-tech text-xs uppercase text-[#B77A50]">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-body text-lg font-medium underline decoration-[#A52E27] underline-offset-4 hover:text-[#A52E27]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono-tech text-xs uppercase text-[#B77A50]">
                    WhatsApp / Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={siteConfig.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-lg font-medium underline decoration-[#A52E27] underline-offset-4 hover:text-[#A52E27]"
                    >
                      {siteConfig.contact.phone} ↗
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono-tech text-xs uppercase text-[#B77A50]">
                    Global Presence
                  </dt>
                  <dd className="mt-1 font-body text-base text-[var(--ink)]/85">
                    {siteConfig.contact.address.country} &mdash; {siteConfig.contact.address.coverage}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

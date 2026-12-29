import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata, getBlogJsonLd } from "@/lib/seo";
import { blogPosts } from "@/config/content";
import { GlassSurface } from "@/components/ui/GlassSurface";

export const metadata: Metadata = constructMetadata({
  title: "Blogs",
  description:
    "Technical articles and engineering perspectives on enterprise software, production AI, cybersecurity, and GEO/SEO from THEKOLLI GROUP.",
  path: "/blogs",
});

export default function BlogsPage() {
  const jsonLd = getBlogJsonLd(blogPosts);

  return (
    <div className="bg-[#09090B] py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="tk-wrap">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tk-eyebrow">THEKOLLI GROUP &middot; Journal</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold text-[#F5F5F7]">
              Engineering blog.
            </h1>
          </div>
          <p className="max-w-md font-body text-base leading-relaxed text-[#A1A1AA] md:text-right">
            Deep dives on software architecture, applied AI workflows, zero-trust security, and organic search visibility.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} id={post.slug}>
              <GlassSurface className="flex h-full flex-col justify-between rounded-[28px] p-8 sm:p-10">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                      {post.category}
                    </span>
                    <span className="font-mono-tech text-xs text-[#A1A1AA]">
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-semibold leading-tight text-[#F5F5F7] sm:text-3xl">
                    {post.title}
                  </h2>

                  <p className="mt-4 font-body text-base font-medium leading-relaxed text-[#E4E4E7]">
                    {post.excerpt}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
                    {post.sections.map((section) => (
                      <div key={section.heading}>
                        <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                          {section.heading}
                        </h3>
                        <div className="mt-2 space-y-2.5 font-body text-sm leading-relaxed text-[#A1A1AA]">
                          {section.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <Link
                    href="/contact"
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#D4A359] no-underline hover:underline"
                  >
                    Discuss this topic with our team &rarr;
                  </Link>
                </div>
              </GlassSurface>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

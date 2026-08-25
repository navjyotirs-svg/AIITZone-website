import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { OptimizedLink } from "@/components/OptimizedLink";
import { blogPosts } from "@/data/blog/posts";

// Duplicate archive of /blog — canonical points to /blog to avoid double
// indexing of the same article list.
export const metadata: Metadata = {
  title: "Blog and Insights",
  description:
    "Read insights on ERP, CRM, website development, digital marketing, AI, automation, mobile apps, and business software.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog and Insights",
    description:
      "Practical articles on software, ERP, AI, and business growth.",
    url: "/blog",
  },
};

export default function BlogPage() {
  return (
    <MarketingPage
      eyebrow="Blog and Insights"
      title="Practical digital transformation insights"
      description="Guides, ideas, and strategy notes for businesses planning websites, ERP, CRM, apps, automation, and marketing."
    >
      <MotionSection className="py-20">
        <div className="section-shell grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <OptimizedLink
              key={post.slug}
              href={`/resources/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em]">
                <span className="text-[var(--accent-secondary)]">{post.category}</span>
                <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingMinutes} min read
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{post.excerpt}</p>
              <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-[var(--accent-primary)]">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </OptimizedLink>
          ))}
        </div>
      </MotionSection>
    </MarketingPage>
  );
}

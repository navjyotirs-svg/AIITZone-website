import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { MotionSection } from "@/components/MotionSection";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata, brandLegal, siteUrl } from "@/lib/seo";
import { blogPosts } from "@/data/blog/posts";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    ogType: "article",
  });
}

export default async function BlogArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: brandLegal,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: brandLegal,
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.category },
    ],
  };

  return (
    <main className="min-w-0">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="relative overflow-hidden bg-navjyoti-radial py-20">
        <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
        <div className="section-shell relative max-w-3xl">
          <nav className="mb-6 text-sm text-[var(--text-muted)]" aria-label="Breadcrumb">
            <OptimizedLink href="/" className="hover:text-[var(--accent-primary)]">Home</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <OptimizedLink href="/blog" className="hover:text-[var(--accent-primary)]">Blog</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[var(--text-secondary)]">{post.category}</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aqua">{post.category}</p>
          <h1 className="mt-4 break-words font-display text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]">
            <span>{post.date}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.readingMinutes} min read
            </span>
          </div>
        </div>
      </section>

      <MotionSection className="py-20">
        <div className="section-shell max-w-3xl">
          <p className="border-l-4 border-[var(--accent-secondary)] pl-5 text-lg leading-9 text-[var(--text-secondary)]">
            {post.excerpt}
          </p>
          <div className="mt-12 flex flex-col gap-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mt-4 text-base leading-8 text-[var(--text-secondary)]">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Want help applying this to your business?
            </h2>
            <p className="mt-3 text-base leading-8 text-[var(--text-secondary)]">
              Our team can review your current workflows and recommend the right software approach.
            </p>
            <div className="mt-6">
              <OptimizedLink
                href="/contact-us"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                <ArrowLeft className="h-4 w-4 rotate-180" aria-hidden="true" />
                Contact our team
              </OptimizedLink>
            </div>
          </div>
        </div>
      </MotionSection>
    </main>
  );
}

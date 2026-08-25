import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock } from "lucide-react";
import { DocsArticleActions } from "@/components/documentation/DocsArticleActions";
import { DocsBlockRenderer } from "@/components/documentation/DocsBlockRenderer";
import { DocsSidebar } from "@/components/documentation/DocsSidebar";
import { DocsToc } from "@/components/documentation/DocsToc";
import { JsonLd } from "@/components/JsonLd";
import { OptimizedLink } from "@/components/OptimizedLink";
import {
  documentationArticles,
  getDocumentationArticleBySlug,
  getDocumentationArticlesByCategory,
  getDocumentationCategory,
  getRelatedDocumentationArticles,
} from "@/data/documentation";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";

import "@/components/documentation/documentation.css";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return documentationArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = getDocumentationArticleBySlug(slug);

  if (!article) {
    return { title: "Guide not found" };
  }

  const base = createPageMetadata({
    title: article.title,
    description: article.description,
    path: `/resources/documentation/${article.slug}`,
    ogType: "article",
  });

  return {
    ...base,
    keywords: article.keywords,
    openGraph: {
      ...base.openGraph,
      type: "article",
    },
  };
}

export default async function DocumentationArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = getDocumentationArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const category = getDocumentationCategory(article.categoryId);
  const categoryArticles = getDocumentationArticlesByCategory(article.categoryId);
  const currentIndex = categoryArticles.findIndex((candidate) => candidate.slug === article.slug);
  const previous = currentIndex > 0 ? categoryArticles[currentIndex - 1] : undefined;
  const next =
    currentIndex >= 0 && currentIndex < categoryArticles.length - 1
      ? categoryArticles[currentIndex + 1]
      : undefined;
  const related = getRelatedDocumentationArticles(article);

  const tocItems = article.sections.map((section) => ({ id: section.id, heading: section.heading }));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Resources", item: absoluteUrl("/resources") },
      {
        "@type": "ListItem",
        position: 3,
        name: "Documentation",
        item: absoluteUrl("/resources/documentation"),
      },
      { "@type": "ListItem", position: 4, name: article.title, item: absoluteUrl(`/resources/documentation/${article.slug}`) },
    ],
  };

  return (
    <main className="min-w-0">
      <section className="relative overflow-hidden bg-navjyoti-radial py-14">
        <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
        <div className="section-shell relative">
          <nav className="docs-breadcrumb mb-5 text-sm text-[var(--text-muted)]" aria-label="Breadcrumb">
            <OptimizedLink href="/" className="hover:text-[var(--accent-primary)]">Home</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <OptimizedLink href="/resources" className="hover:text-[var(--accent-primary)]">Resources</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <OptimizedLink href="/resources/documentation" className="hover:text-[var(--accent-primary)]">Documentation</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[var(--text-secondary)]">{category?.name}</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aqua">
            {category?.name ?? "Documentation"}
          </p>
          <h1 className="mt-4 max-w-3xl break-words font-display text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl">
            {article.title}
          </h1>
          <div className="docs-article__meta">
            <span className="docs-article__meta-item">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {category?.name ?? "Documentation"}
            </span>
            <span className="docs-article__meta-item">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {article.readMinutes} min read
            </span>
            <span className="docs-article__meta-item">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Updated {article.updatedAt}
            </span>
          </div>
          <DocsArticleActions />
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell docs-article-shell">
          <DocsSidebar activeSlug={article.slug} />

          <article className="docs-article">
            <p className="docs-article__desc">{article.description}</p>
            <hr className="docs-article__divider" />

            <div className="docs-article__body">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} aria-labelledby={`heading-${section.id}`}>
                  <h2 id={`heading-${section.id}`} className="scroll-mt-24 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 grid gap-4">
                    {section.blocks.map((block, index) => (
                      <DocsBlockRenderer key={index} block={block} />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="docs-prevnext">
              {previous ? (
                <OptimizedLink
                  href={`/resources/documentation/${previous.slug}`}
                  className="docs-prevnext__link"
                >
                  <span className="docs-prevnext__label">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </span>
                  <span className="docs-prevnext__title">{previous.title}</span>
                </OptimizedLink>
              ) : (
                <span />
              )}
              {next ? (
                <OptimizedLink
                  href={`/resources/documentation/${next.slug}`}
                  className="docs-prevnext__link"
                  data-next="true"
                >
                  <span className="docs-prevnext__label">
                    Next
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="docs-prevnext__title">{next.title}</span>
                </OptimizedLink>
              ) : null}
            </div>

            {related.length > 0 ? (
              <div className="mt-12">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">Related guides</h2>
                <div className="docs-card-grid mt-5">
                  {related.map((relatedArticle) => (
                    <OptimizedLink
                      key={relatedArticle.slug}
                      href={`/resources/documentation/${relatedArticle.slug}`}
                      className="docs-card"
                    >
                      <span className="docs-card__title">{relatedArticle.title}</span>
                      <span className="docs-card__desc">{relatedArticle.description}</span>
                      <span className="docs-card__meta">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Read guide
                      </span>
                    </OptimizedLink>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Need more help?
              </h2>
              <p className="mt-3 text-base leading-8 text-[var(--text-secondary)]">
                Our support team can walk through this guide with your account, or help you plan
                customisations for your workflows.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <OptimizedLink
                  href="/resources/support"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  Open a support request
                </OptimizedLink>
                <OptimizedLink
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  Contact the team
                </OptimizedLink>
              </div>
            </div>
          </article>

          <aside className="docs-toc-column">
            <DocsToc items={tocItems} />
          </aside>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema} />
    </main>
  );
}

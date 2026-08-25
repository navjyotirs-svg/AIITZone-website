import type { Metadata } from "next";
import { LifeBuoy, MessageCircleQuestion, PlayCircle } from "lucide-react";
import { DocsBrowser } from "@/components/documentation/DocsBrowser";
import { OptimizedLink } from "@/components/OptimizedLink";
import {
  documentationCategories,
  documentationSearchItems,
} from "@/data/documentation";
import { createPageMetadata } from "@/lib/seo";

import "@/components/documentation/documentation.css";

export const metadata: Metadata = createPageMetadata({
  title: "Documentation & Help Centre",
  description:
    "Product documentation and help guides for AIITZone software — ERP, CRM, HRMS, billing, restaurant, hotel, education, healthcare, AI automation, cloud integrations, and troubleshooting.",
  path: "/resources/documentation",
});

export default function DocumentationPage() {
  return (
    <main className="min-w-0">
      <section className="relative overflow-hidden bg-navjyoti-radial py-16">
        <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
        <div className="section-shell relative">
          <nav className="docs-breadcrumb mb-6 text-sm text-[var(--text-muted)]" aria-label="Breadcrumb">
            <OptimizedLink href="/" className="hover:text-[var(--accent-primary)]">Home</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <OptimizedLink href="/resources" className="hover:text-[var(--accent-primary)]">Resources</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[var(--text-secondary)]">Documentation</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aqua">Documentation &amp; Help Centre</p>
          <h1 className="mt-4 max-w-3xl break-words font-display text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl">
            How-to guides for your Navvy software
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--text-secondary)]">
            Step-by-step documentation for setup, everyday usage, AI and automation, cloud
            integrations, and quick fixes — written for the people who actually run your operations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <OptimizedLink
              href="/resources/support"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <LifeBuoy className="h-4 w-4" aria-hidden="true" />
              Contact support
            </OptimizedLink>
            <OptimizedLink
              href="/resources/faqs"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
              Browse FAQs
            </OptimizedLink>
            <OptimizedLink
              href="/book-demo"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              Book a demo
            </OptimizedLink>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell">
          <DocsBrowser
            categories={documentationCategories}
            articles={documentationSearchItems}
            allCount={documentationSearchItems.length}
          />
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell">
          <div className="grid gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-8 shadow-[var(--shadow-sm)] md:grid-cols-3 md:p-10">
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Still stuck after a guide?
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                Our support team will guide you through the steps with your actual account.
              </p>
            </div>
            <div className="flex items-center gap-4 md:col-span-2 md:justify-end">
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
        </div>
      </section>
    </main>
  );
}
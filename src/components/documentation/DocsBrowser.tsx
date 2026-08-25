"use client";

import { ArrowRight, BookOpen, FileText, Layers, LifeBuoy, Plug, Rocket } from "lucide-react";
import { useMemo, useState } from "react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { DocsIcon } from "@/components/documentation/DocsIcon";
import { DocsSearch } from "@/components/documentation/DocsSearch";
import type { DocumentationCategory, DocumentationSearchItem } from "@/data/documentation";

type DocsBrowserProps = {
  categories: Pick<DocumentationCategory, "id" | "name" | "iconName" | "description">[];
  articles: DocumentationSearchItem[];
  allCount: number;
};

type QuickAction = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "rocket" | "layers" | "plug" | "lifebuoy";
};

const quickActions: QuickAction[] = [
  { id: "getting-started", title: "Getting started", description: "Accounts, roles and first module setup", href: "#getting-started", icon: "rocket" },
  { id: "business-software", title: "Product guides", description: "ERP, CRM, HRMS, billing and inventory", href: "#business-software", icon: "layers" },
  { id: "cloud-integrations", title: "Integrations & APIs", description: "Payments, webhooks and cloud setup", href: "#cloud-integrations", icon: "plug" },
  { id: "troubleshooting", title: "Troubleshooting", description: "Login, sync and performance fixes", href: "#troubleshooting", icon: "lifebuoy" },
];

const quickActionIcons = { rocket: Rocket, layers: Layers, plug: Plug, lifebuoy: LifeBuoy };

export function DocsBrowser({ categories, articles, allCount }: DocsBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleArticles = useMemo(
    () =>
      activeCategory === "all"
        ? articles
        : articles.filter((article) => article.categoryId === activeCategory),
    [articles, activeCategory]
  );

  const visibleCategories = useMemo(
    () =>
      activeCategory === "all"
        ? categories
        : categories.filter((category) => category.id === activeCategory),
    [categories, activeCategory]
  );

  return (
    <div>
      <DocsSearch />

      <div className="docs-chips" role="group" aria-label="Filter documentation by category">
        <button
          type="button"
          className="docs-chip"
          data-active={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
        >
          All articles ({allCount})
        </button>
        {categories.map((category) => {
          const count = articles.filter((article) => article.categoryId === category.id).length;
          return (
            <button
              key={category.id}
              type="button"
              className="docs-chip"
              data-active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name} ({count})
            </button>
          );
        })}
      </div>

      <div className="docs-quick-actions">
        {quickActions.map((action) => {
          const Icon = quickActionIcons[action.icon];
          return (
            <OptimizedLink key={action.id} href={action.href} className="docs-quick-action group">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[var(--accent-primary)] dark:bg-blue-500/15">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="docs-quick-action__title">
                {action.title}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="docs-quick-action__desc">{action.description}</span>
            </OptimizedLink>
          );
        })}
      </div>

      {visibleCategories.map((category) => {
        const categoryArticles = visibleArticles.filter(
          (article) => article.categoryId === category.id
        );
        return (
          <section key={category.id} id={category.id} className="docs-category mt-12 first:mt-10">
            <div className="docs-category__head">
              <span className="docs-icon-tile">
                <DocsIcon name={category.iconName} />
              </span>
              <h2 className="docs-category__title">{category.name}</h2>
            </div>
            <p className="docs-category__desc">{category.description}</p>
            <div className="docs-card-grid">
              {categoryArticles.map((article) => (
                <OptimizedLink
                  key={article.slug}
                  href={`/resources/documentation/${article.slug}`}
                  className="docs-card"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--accent-primary)] dark:bg-blue-500/15">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="docs-card__title">{article.title}</span>
                  <span className="docs-card__desc">{article.description}</span>
                  <span className="docs-card__meta">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    Read guide
                  </span>
                </OptimizedLink>
              ))}
            </div>
          </section>
        );
      })}

      {visibleArticles.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 text-center text-sm text-[var(--text-secondary)]">
          No articles in this category yet.
        </p>
      ) : null}
    </div>
  );
}

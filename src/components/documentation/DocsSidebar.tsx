import { OptimizedLink } from "@/components/OptimizedLink";
import {
  documentationCategories,
  getDocumentationArticlesByCategory,
} from "@/data/documentation";
import { DocsIcon } from "./DocsIcon";

type DocsSidebarProps = {
  activeSlug: string;
};

export function DocsSidebar({ activeSlug }: DocsSidebarProps) {
  return (
    <nav className="docs-sidebar" aria-label="Documentation navigation">
      <OptimizedLink href="/resources/documentation" className="docs-sidebar__title">
        Documentation
      </OptimizedLink>
      {documentationCategories.map((category) => {
        const articles = getDocumentationArticlesByCategory(category.id);
        return (
          <div key={category.id} className="docs-sidebar__group">
            <p className="docs-sidebar__group-title">
              <DocsIcon name={category.iconName} />
              {category.name}
            </p>
            <div className="docs-sidebar__links">
              {articles.map((article) => (
                <OptimizedLink
                  key={article.slug}
                  href={`/resources/documentation/${article.slug}`}
                  className="docs-sidebar__link"
                  data-active={article.slug === activeSlug}
                  aria-current={article.slug === activeSlug ? "page" : undefined}
                >
                  {article.title}
                </OptimizedLink>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
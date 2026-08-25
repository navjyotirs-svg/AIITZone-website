import { documentationCategories } from "./categories";
import { gettingStartedArticles } from "./getting-started";
import { businessSoftwareArticles } from "./business-software";
import { industrySoftwareArticles } from "./industry-software";
import { aiAutomationArticles } from "./ai-automation";
import { cloudIntegrationArticles } from "./cloud-integrations";
import { troubleshootingArticles } from "./troubleshooting";
import type { DocumentationArticle, DocumentationSearchItem } from "./types";

export { documentationCategories } from "./categories";
export type {
  DocumentationArticle,
  DocumentationBlock,
  DocumentationCategory,
  DocumentationSearchItem,
  DocumentationSection,
} from "./types";

const allArticles: DocumentationArticle[] = [
  ...gettingStartedArticles,
  ...businessSoftwareArticles,
  ...industrySoftwareArticles,
  ...aiAutomationArticles,
  ...cloudIntegrationArticles,
  ...troubleshootingArticles,
];

export const documentationArticles: DocumentationArticle[] = allArticles;

export const documentationSearchItems: DocumentationSearchItem[] = allArticles.map(
  ({ slug, title, description, categoryId, keywords }) => ({
    slug,
    title,
    description,
    categoryId,
    keywords,
  })
);

export function getDocumentationArticleBySlug(slug: string): DocumentationArticle | undefined {
  return allArticles.find((article) => article.slug === slug);
}

export function getDocumentationArticlesByCategory(categoryId: string): DocumentationArticle[] {
  return allArticles.filter((article) => article.categoryId === categoryId);
}

export function getRelatedDocumentationArticles(
  article: DocumentationArticle,
  limit = 3
): DocumentationArticle[] {
  const related = article.relatedArticleIds
    .map((slug) => allArticles.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is DocumentationArticle => Boolean(candidate));
  const fallback = allArticles
    .filter((candidate) => candidate.slug !== article.slug && candidate.categoryId === article.categoryId)
    .slice(0, limit - related.length);
  return [...related, ...fallback].slice(0, limit);
}

export function getDocumentationCategory(categoryId: string) {
  return documentationCategories.find((category) => category.id === categoryId);
}

export function filterDocumentationSearchItems(query: string): DocumentationSearchItem[] {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  return documentationSearchItems.filter((item) => {
    const haystack = [item.title, item.description, ...item.keywords].join(" ").toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

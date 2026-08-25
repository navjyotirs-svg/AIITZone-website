export type DocumentationBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "steps"; items: string[] }
  | { kind: "note"; text: string }
  | { kind: "tip"; text: string }
  | { kind: "warning"; text: string }
  | { kind: "callout"; title: string; text: string }
  | { kind: "table"; headers: string[]; rows: string[][] };

export type DocumentationSection = {
  id: string;
  heading: string;
  blocks: DocumentationBlock[];
};

export type DocumentationArticle = {
  id: string;
  slug: string;
  categoryId: string;
  title: string;
  description: string;
  keywords: string[];
  readMinutes: number;
  updatedAt: string;
  sections: DocumentationSection[];
  relatedArticleIds: string[];
};

export type DocumentationCategory = {
  id: string;
  name: string;
  iconName: string;
  description: string;
};

export type DocumentationSearchItem = {
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  keywords: string[];
};
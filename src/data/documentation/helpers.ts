import type {
  DocumentationArticle,
  DocumentationBlock,
} from "./types";

export const paragraph = (text: string): DocumentationBlock => ({ kind: "paragraph", text });
export const list = (items: string[]): DocumentationBlock => ({ kind: "list", items });
export const steps = (items: string[]): DocumentationBlock => ({ kind: "steps", items });
export const note = (text: string): DocumentationBlock => ({ kind: "note", text });
export const tip = (text: string): DocumentationBlock => ({ kind: "tip", text });
export const warning = (text: string): DocumentationBlock => ({ kind: "warning", text });
export const callout = (title: string, text: string): DocumentationBlock => ({ kind: "callout", title, text });
export const table = (headers: string[], rows: string[][]): DocumentationBlock => ({ kind: "table", headers, rows });

let articleCounter = 0;

export const article = (data: Omit<DocumentationArticle, "id">): DocumentationArticle => {
  articleCounter += 1;
  return { id: `doc-${articleCounter}`, ...data };
};
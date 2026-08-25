import { AlertTriangle, CheckCircle2, Info, Lightbulb, Sparkles } from "lucide-react";
import type { DocumentationBlock } from "@/data/documentation";

export function DocsBlockRenderer({ block }: { block: DocumentationBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <p className="docs-block--paragraph">{block.text}</p>;

    case "list":
      return (
        <ul className="docs-block--list">
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="docs-block--steps">
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ol>
      );

    case "note":
      return (
        <div className="docs-note">
          <p className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
            <Info className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
            Note
          </p>
          <p className="mt-1">{block.text}</p>
        </div>
      );

    case "tip":
      return (
        <div className="docs-tip">
          <p className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
            <Lightbulb className="h-4 w-4 shrink-0 text-[var(--accent-success)]" aria-hidden="true" />
            Tip
          </p>
          <p className="mt-1">{block.text}</p>
        </div>
      );

    case "warning":
      return (
        <div className="docs-warning">
          <p className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#e11d48]" aria-hidden="true" />
            Warning
          </p>
          <p className="mt-1">{block.text}</p>
        </div>
      );

    case "callout":
      return (
        <div className="docs-callout">
          <p className="docs-callout__title">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            {block.title}
          </p>
          <p>{block.text}</p>
        </div>
      );

    case "table":
      return (
        <div className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

export function DocsIntroCard({ text }: { text: string }) {
  return (
    <div className="docs-callout">
      <p className="docs-callout__title">
        <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
        In this guide
      </p>
      <p>{text}</p>
    </div>
  );
}

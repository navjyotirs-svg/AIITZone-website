"use client";

import { Check, Copy, Printer } from "lucide-react";
import { useState } from "react";

export function DocsArticleActions() {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this article link:", url);
    }
  }

  return (
    <div className="docs-actions">
      <button type="button" className="docs-action-btn" data-copied={copied} onClick={copyLink}>
        {copied ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        {copied ? "Link copied" : "Copy link"}
      </button>
      <button type="button" className="docs-action-btn" onClick={() => window.print()}>
        <Printer className="h-4 w-4" aria-hidden="true" />
        Print article
      </button>
    </div>
  );
}

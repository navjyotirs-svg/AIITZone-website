"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Safe renderer for the small markdown subset the assistant uses:
 * paragraphs, bullet / numbered lists, headings, **bold**, `code` and links.
 * No HTML is ever injected; links are limited to site paths and a short
 * allow-list of trusted destinations.
 */

const TRUSTED_EXTERNAL = /^https:\/\/(aiitzone\.com|wa\.me|api\.whatsapp\.com|www\.linkedin\.com|www\.youtube\.com)(\/|$)/i;

export function safeHref(href: string): string | null {
  const value = href.trim();
  if (/^\/(?!\/)[A-Za-z0-9/_\-#?=&.%]*$/.test(value)) return value;
  if (TRUSTED_EXTERNAL.test(value)) return value;
  if (/^mailto:[^\s@]+@[^\s@]+$/i.test(value)) return value;
  if (/^tel:\+?[0-9 ()-]{6,20}$/i.test(value)) return value;
  return null;
}

type InlineProps = { text: string; onNavigate?: () => void };

function Inline({ text, onNavigate }: InlineProps) {
  const parts: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      parts.push(<code key={key++}>{token.slice(1, -1)}</code>);
    } else {
      const linkMatch = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token);
      const label = linkMatch?.[1] ?? token;
      const href = linkMatch ? safeHref(linkMatch[2]) : null;
      if (!href) {
        parts.push(label);
      } else if (href.startsWith("/")) {
        parts.push(
          <Link key={key++} href={href} onClick={onNavigate}>
            {label}
          </Link>,
        );
      } else {
        parts.push(
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>,
        );
      }
    }
    last = match.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

type Block =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] };

function parse(markdown: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) blocks.push({ kind: "p", text: paragraph.join(" ") });
    paragraph = [];
  };

  for (const rawLine of markdown.replace(/\r/g, "").split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flush();
      continue;
    }
    const bullet = /^[-*•]\s+(.*)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line);
    const heading = /^#{1,4}\s+(.*)$/.exec(line);
    if (bullet || numbered) {
      flush();
      const kind = bullet ? "ul" : "ol";
      const text = (bullet ?? numbered)![1];
      const previous = blocks[blocks.length - 1];
      if (previous && previous.kind === kind) previous.items.push(text);
      else blocks.push({ kind, items: [text] });
    } else if (heading) {
      flush();
      blocks.push({ kind: "h", text: heading[1] });
    } else {
      paragraph.push(line);
    }
  }
  flush();
  return blocks;
}

export function ChatMarkdown({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  return (
    <>
      {parse(text).map((block, index) => (
        <Fragment key={index}>
          {block.kind === "p" && (
            <p>
              <Inline text={block.text} onNavigate={onNavigate} />
            </p>
          )}
          {block.kind === "h" && (
            <p className="aic-md-heading">
              <Inline text={block.text} onNavigate={onNavigate} />
            </p>
          )}
          {block.kind === "ul" && (
            <ul>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Inline text={item} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          )}
          {block.kind === "ol" && (
            <ol>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Inline text={item} onNavigate={onNavigate} />
                </li>
              ))}
            </ol>
          )}
        </Fragment>
      ))}
    </>
  );
}

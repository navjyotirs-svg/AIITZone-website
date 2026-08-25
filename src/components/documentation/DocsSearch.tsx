"use client";

import { ArrowRight, Search, SearchX, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { documentationSearchItems, filterDocumentationSearchItems } from "@/data/documentation";
import { getDocumentationCategory } from "@/data/documentation";

export function DocsSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const results = useMemo(() => filterDocumentationSearchItems(query), [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key === "/" && !open && target?.tagName !== "INPUT" && target?.tagName !== "TEXTAREA") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  }

  useEffect(() => {
    const activeElement = listRef.current?.querySelector(`[data-index="${activeIndex}"]`);
    activeElement?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <div className="docs-search">
      <div className="docs-search__field">
        <Search className="docs-search__icon h-5 w-5" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls="docs-search-results"
          aria-label="Search documentation"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onInputKeyDown}
          className="docs-search__input"
          placeholder={'Search the documentation — try "invoice", "roles" or "POS"'}
        />
        {query ? (
          <button
            type="button"
            className="docs-search__clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setOpen(false);
              inputRef.current?.focus();
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <p className="docs-search__hint">
        <span>Quick jump:</span>
        <kbd>/</kbd>
        <span>focus search</span>
      </p>

      {open ? (
        <div className="docs-results">
          {results.length > 0 ? (
            <ul ref={listRef} id="docs-search-results" role="listbox" className="docs-results__group">
              {results.map((item, index) => {
                const category = getDocumentationCategory(item.categoryId);
                return (
                  <li key={item.slug} role="option" aria-selected={index === activeIndex}>
                    <OptimizedLink
                      href={`/resources/documentation/${item.slug}`}
                      onClick={() => {
                        setOpen(false);
                        setQuery("");
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      data-index={index}
                      data-active={index === activeIndex}
                      className="docs-results__item"
                    >
                      <Search className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="docs-results__item-title">{item.title}</span>
                        <span className="docs-results__item-desc">{item.description}</span>
                        <span className="docs-results__item-meta">
                          {category?.name ?? "Documentation"}
                          <ArrowRight className="ml-1 inline h-3.5 w-3.5 align-[-0.15rem]" aria-hidden="true" />
                        </span>
                      </span>
                    </OptimizedLink>
                  </li>
                );
              })}
            </ul>
          ) : query.trim() ? (
            <div className="docs-results__empty">
              <SearchX className="mx-auto mb-2 h-6 w-6" aria-hidden="true" />
              No articles match &quot;{query}&quot;. Try a broader term like &quot;billing&quot; or &quot;login&quot;.
            </div>
          ) : (
            <div className="docs-results__empty">
              Type to search {documentationSearchItems.length} articles — use the / key to jump here.
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

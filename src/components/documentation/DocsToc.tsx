"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type DocsTocProps = {
  items: { id: string; heading: string }[];
  className?: string;
};

export function DocsToc({ items, className }: DocsTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const ticking = useRef(false);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const computeActive = () => {
      const offset = 120;
      let current = items[0]?.id ?? "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= offset) {
          current = heading.id;
        }
      }
      setActiveId(current);
    };

    computeActive();

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        computeActive();
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className={cn("docs-toc", className)} aria-label="On this page">
      <p className="docs-toc__title">On this page</p>
      <ul className="docs-toc__list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="docs-toc__link"
              data-active={activeId === item.id}
              onClick={(event) => {
                const heading = document.getElementById(item.id);
                if (heading) {
                  event.preventDefault();
                  window.scrollTo({
                    top: heading.getBoundingClientRect().top + window.scrollY - 96,
                    behavior: "smooth",
                  });
                  history.replaceState(null, "", `#${item.id}`);
                }
              }}
            >
              {item.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

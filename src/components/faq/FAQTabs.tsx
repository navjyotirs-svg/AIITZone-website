"use client";

import { useRef, KeyboardEvent } from "react";
import { FAQCategory } from "@/data/faqs/types";

type FAQTabsProps = {
  categories: FAQCategory[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
};

export function FAQTabs({ categories, activeCategoryId, onSelectCategory }: FAQTabsProps) {
  const tabsRef = useRef<HTMLDivElement | null>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const tabButtons = tabsRef.current?.querySelectorAll<HTMLButtonElement>('button[role="tab"]');
    if (!tabButtons) return;

    let nextIndex: number | null = null;

    switch (e.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabButtons.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabButtons.length - 1;
        break;
      default:
        return; // Let other keys behave normally
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const targetButton = tabButtons[nextIndex];
      targetButton.focus();
      // Optionally activate tab on focus
      onSelectCategory(categories[nextIndex].id);
    }
  };

  return (
    <div
      ref={tabsRef}
      className="faq-tabs"
      role="tablist"
      aria-label="Frequently Asked Questions Categories"
    >
      {categories.map((category, index) => {
        const isSelected = category.id === activeCategoryId;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={`faq-tabpanel-${category.id}`}
            id={`faq-tab-${category.id}`}
            tabIndex={isSelected ? 0 : -1}
            className="faq-tab-btn"
            onClick={() => onSelectCategory(category.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { FAQItem as FAQItemType } from "@/data/faqs/types";
import { FAQItem } from "./FAQItem";

type FAQAccordionProps = {
  items: FAQItemType[];
  activeCategoryId: string;
};

export function FAQAccordion({ items, activeCategoryId }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Automatically open the first FAQ when switching categories
  useEffect(() => {
    setOpenIndex(0);
  }, [activeCategoryId]);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      {items.map((item, index) => (
        <FAQItem
          key={item.id}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </>
  );
}

"use client";

import { Plus } from "lucide-react";
import { FAQItem as FAQItemType } from "@/data/faqs/types";

type FAQItemProps = {
  item: FAQItemType;
  isOpen: boolean;
  onToggle: () => void;
};

export function FAQItem({ item, isOpen, onToggle }: FAQItemProps) {
  const { id, question, answer } = item;

  return (
    <div
      className="faq-item"
      data-open={isOpen}
      data-reveal
    >
      <div className="faq-item__header">
        <h3>
          <button
            type="button"
            className="faq-item__trigger"
            aria-expanded={isOpen}
            aria-controls={`faq-answer-${id}`}
            id={`faq-question-${id}`}
            onClick={onToggle}
          >
            <span className="faq-item__question">{question}</span>
            <span className="faq-item__icon-box" aria-hidden="true">
              <Plus size={18} strokeWidth={2.5} />
            </span>
          </button>
        </h3>
      </div>
      <div
        id={`faq-answer-${id}`}
        className="faq-answer-wrapper"
        role="region"
        aria-labelledby={`faq-question-${id}`}
        aria-hidden={!isOpen}
        inert={!isOpen ? true : undefined}
      >
        <div className="faq-answer">
          <div className="faq-answer__content">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { FAQTabs } from "./FAQTabs";
import { FAQAccordion } from "./FAQAccordion";
import { globalFAQCategories } from "@/data/faqs/globalFAQs";
import { serviceSpecificFAQs } from "@/data/faqs/serviceFAQs";
import { industrySpecificFAQs } from "@/data/faqs/industryFAQs";
import { FAQCategory, FAQItem } from "@/data/faqs/types";
import "./faq.css";

type FAQSectionProps = {
  serviceSlug?: string;
  industrySlug?: string;
  serviceName?: string;
  serviceCategory?: string;
  originalFAQs?: { question: string; answer: string; }[];
  alternativeHeading?: boolean;
  hideHeading?: boolean;
  className?: string;
};

export function FAQSection({
  serviceSlug,
  industrySlug,
  serviceName,
  serviceCategory,
  originalFAQs,
  alternativeHeading = false,
  hideHeading = false,
  className = ""
}: FAQSectionProps) {
  const sectionRef = useSectionReveal<HTMLElement>();

  // Determine the categories to display
  const [categories, setCategories] = useState<FAQCategory[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<string>("");
  const [displayedCategoryId, setDisplayedCategoryId] = useState<string>("");
  const [transitionState, setTransitionState] = useState<"idle" | "exit" | "enter">("idle");
  const transitionTimeout = useRef<NodeJS.Timeout | null>(null);

  // Load FAQ categories on mount or slug changes
  useEffect(() => {
    let activeCategories: FAQCategory[] = [];

    if (serviceSlug && serviceSpecificFAQs[serviceSlug]) {
      // Use mapped custom service categories
      activeCategories = serviceSpecificFAQs[serviceSlug];
    } else if (industrySlug && industrySpecificFAQs[industrySlug]) {
      // Use mapped custom industry categories
      activeCategories = industrySpecificFAQs[industrySlug];
    } else if (serviceSlug || industrySlug || originalFAQs) {
      // Fallback service/industry page tab generation
      const pageTitle = serviceName || serviceCategory || "Service Info";
      
      // 1. Service/Industry specific category
      const specificItems: FAQItem[] = (originalFAQs || []).map((faq, index) => ({
        id: `spec-${index}`,
        question: faq.question,
        answer: faq.answer
      }));

      const specificCategory: FAQCategory = {
        id: "service-specific",
        label: pageTitle,
        items: specificItems
      };

      // 2. Pricing category (fetched from global Pricing & Delivery)
      const globalPricing = globalFAQCategories.find(c => c.id === "pricing-delivery");
      const pricingCategory: FAQCategory = globalPricing ? {
        id: "pricing",
        label: "Pricing",
        items: globalPricing.items
      } : { id: "pricing", label: "Pricing", items: [] };

      // 3. Support category (fetched from global Support & Maintenance)
      const globalSupport = globalFAQCategories.find(c => c.id === "support-maintenance");
      const supportCategory: FAQCategory = globalSupport ? {
        id: "support",
        label: "Support",
        items: globalSupport.items
      } : { id: "support", label: "Support", items: [] };

      activeCategories = [
        ...(specificItems.length > 0 ? [specificCategory] : []),
        pricingCategory,
        supportCategory
      ];
    } else {
      // Homepage / Global view
      activeCategories = globalFAQCategories;
    }

    setCategories(activeCategories);

    if (activeCategories.length > 0) {
      setActiveCategoryId(activeCategories[0].id);
      setDisplayedCategoryId(activeCategories[0].id);
    }
  }, [serviceSlug, industrySlug, serviceName, serviceCategory, originalFAQs]);

  // Handle category tab change with fade out/up transition
  const handleSelectCategory = (id: string) => {
    if (id === activeCategoryId) return;

    if (transitionTimeout.current) {
      clearTimeout(transitionTimeout.current);
    }

    setTransitionState("exit");
    setActiveCategoryId(id);

    // After 150ms (exit transition completes), replace content and start enter transition
    transitionTimeout.current = setTimeout(() => {
      setDisplayedCategoryId(id);
      setTransitionState("enter");

      // Small paint tick before setting back to idle to trigger the CSS entrance animation
      transitionTimeout.current = setTimeout(() => {
        setTransitionState("idle");
      }, 50);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (transitionTimeout.current) clearTimeout(transitionTimeout.current);
    };
  }, []);

  // Compile once per category set instead of rebuilding schema during tab/accordion interaction.
  const schemaJson = useMemo(() => {
    const allAvailableItems: FAQItem[] = categories.flatMap(c => c.items);
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": allAvailableItems.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    });
  }, [categories]);

  if (categories.length === 0) return null;

  const currentCategory = categories.find(c => c.id === displayedCategoryId);
  const faqItems = currentCategory ? currentCategory.items : [];

  // Determine transition CSS classes
  let listTransitionClass = "faq-list-transition ";
  if (transitionState === "exit") {
    listTransitionClass += "faq-list-transition--exit";
  } else if (transitionState === "enter") {
    listTransitionClass += "faq-list-transition--enter";
  } else {
    listTransitionClass += "faq-list-transition--active";
  }

  const eyebrowText = "FREQUENTLY ASKED QUESTIONS";
  const titleText = alternativeHeading
    ? "Everything you need to know before starting your project"
    : "Answers to common questions";
  const descText = "Explore answers about our software development process, pricing, integrations, timelines, support and technology solutions.";

  return (
    <section
      ref={sectionRef}
      className={`faq-section${className ? ` ${className}` : ""}`}
      aria-labelledby={hideHeading ? undefined : "faq-main-heading"}
      aria-label={hideHeading ? "Frequently Asked Questions" : undefined}
    >
      {/* Structured SEO Data Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaJson }}
      />

      {!hideHeading && (
        <div className="faq-section__header">
          <span className="faq-section__eyebrow" data-reveal>
            {eyebrowText}
          </span>
          <h2 id="faq-main-heading" className="faq-section__title" data-reveal>
            {titleText}
          </h2>
          <p className="faq-section__description" data-reveal>
            {descText}
          </p>
        </div>
      )}

      {categories.length > 1 && (
        <div data-reveal>
          <FAQTabs
            categories={categories}
            activeCategoryId={activeCategoryId}
            onSelectCategory={handleSelectCategory}
          />
        </div>
      )}

      <div
        id={`faq-tabpanel-${displayedCategoryId}`}
        role="tabpanel"
        aria-labelledby={`faq-tab-${displayedCategoryId}`}
        className={`faq-section__list ${listTransitionClass}`}
      >
        {faqItems.length > 0 && (
          <FAQAccordion
            items={faqItems}
            activeCategoryId={displayedCategoryId}
          />
        )}
      </div>
    </section>
  );
}

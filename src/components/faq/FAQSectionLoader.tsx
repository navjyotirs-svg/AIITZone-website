"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

type FAQSectionLoaderProps = {
  alternativeHeading?: boolean;
};

const FAQSection = dynamic(
  () => import("@/components/faq/FAQSection").then((module) => module.FAQSection),
  {
    ssr: false,
    loading: () => <FAQSectionSkeleton />,
  },
);

export function FAQSectionLoader(props: FAQSectionLoaderProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "520px 0px", threshold: 0.01 },
    );

    observer.observe(shell);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={shellRef} className="faq-loader">
      {shouldLoad ? <FAQSection {...props} /> : <FAQSectionSkeleton />}
    </div>
  );
}

function FAQSectionSkeleton() {
  return (
    <section className="faq-section faq-section--skeleton" aria-label="Loading frequently asked questions">
      <div className="faq-section__header">
        <span className="faq-skeleton-line faq-skeleton-line--eyebrow" />
        <span className="faq-skeleton-line faq-skeleton-line--title" />
        <span className="faq-skeleton-line faq-skeleton-line--copy" />
      </div>
      <div className="faq-skeleton-tabs">
        <span />
        <span />
        <span />
      </div>
      <div className="faq-section__list">
        {Array.from({ length: 4 }).map((_, index) => (
          <span className="faq-skeleton-item" key={index} />
        ))}
      </div>
    </section>
  );
}

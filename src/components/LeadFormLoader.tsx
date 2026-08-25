"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

type LeadFormLoaderProps = {
  source?: string;
  compact?: boolean;
};

const LeadForm = dynamic(
  () => import("@/components/LeadForm").then((module) => module.LeadForm),
  {
    ssr: false,
    loading: () => <LeadFormSkeleton />,
  },
);

export function LeadFormLoader(props: LeadFormLoaderProps) {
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
      { rootMargin: "420px 0px", threshold: 0.01 },
    );

    observer.observe(shell);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={shellRef} className="lead-form-loader">
      {shouldLoad ? <LeadForm {...props} /> : <LeadFormSkeleton />}
    </div>
  );
}

function LeadFormSkeleton() {
  return (
    <div className="lead-form-skeleton" aria-label="Loading form">
      <div className="lead-form-skeleton__row">
        <span />
        <span />
      </div>
      <div className="lead-form-skeleton__row">
        <span />
        <span />
      </div>
      <span className="lead-form-skeleton__select" />
      <span className="lead-form-skeleton__textarea" />
      <span className="lead-form-skeleton__button" />
    </div>
  );
}

"use client";

import { ResolveIcon } from "./IconResolver";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { ServiceFeature } from "@/data/services/serviceTypes";

type ServiceOverviewProps = {
  title: string;
  descriptions: string[];
  problems: ServiceFeature[];
  eyebrow?: string;
};

export function ServiceOverview({
  title,
  descriptions,
  problems,
  eyebrow = "Service Overview",
}: ServiceOverviewProps) {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="service-section">
      <div className="section-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        {/* Left: overview details */}
        <div className="min-w-0">
          <div data-reveal>
            <p className="service-section__eyebrow">{eyebrow}</p>
            <h2 className="service-section__title">{title}</h2>
          </div>
          <div className="mt-6 flex flex-col gap-5 text-base leading-8 text-[var(--text-secondary)]">
            {descriptions.map((desc, index) => (
              <p key={index} data-reveal>
                {desc}
              </p>
            ))}
          </div>
        </div>

        {/* Right: problems solved */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-7 shadow-[var(--shadow-sm)]">
          <h3 className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-secondary)]" data-reveal>
            Operational Problems Solved
          </h3>
          <div className="flex flex-col gap-6">
            {problems.map((problem) => (
              <div key={problem.title} className="flex gap-4" data-reveal>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgba(225,29,72,0.08)] text-[#e11d48]">
                  <ResolveIcon name={problem.iconName} className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)]">{problem.title}</h4>
                  <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                    {problem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

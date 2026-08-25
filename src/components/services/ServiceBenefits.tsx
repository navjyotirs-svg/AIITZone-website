"use client";

import { ResolveIcon } from "./IconResolver";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { ServiceFeature } from "@/data/services/serviceTypes";

type ServiceBenefitsProps = {
  benefits: ServiceFeature[];
  heading?: string;
  description?: string;
};

export function ServiceBenefits({
  benefits,
  heading = "Measurable Business Benefits",
  description = "What the business gains after the solution is live — faster operations, fewer errors, and a clearer view of performance.",
}: ServiceBenefitsProps) {
  const sectionRef = useSectionReveal<HTMLElement>();

  if (!benefits || benefits.length === 0) return null;

  return (
    <section ref={sectionRef} className="service-section">
      <div className="section-shell">
        <div className="service-section__header mb-14">
          <p className="service-section__eyebrow service-section__eyebrow--center" data-reveal>
            Business Benefits
          </p>
          <h2 className="service-section__title" data-reveal>
            {heading}
          </h2>
          <p className="service-section__description" data-reveal>
            {description}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => (
            <article key={item.title} className="service-card service-card--benefit" data-reveal>
              <div className="service-card__icon">
                <ResolveIcon name={item.iconName} className="h-5 w-5" />
              </div>
              <div className="service-card__body">
                <h3 className="service-card__title">{item.title}</h3>
                <p className="service-card__text">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { ResolveIcon } from "./IconResolver";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { ServiceFeature } from "@/data/services/serviceTypes";

type ServiceCapabilitiesProps = {
  capabilities: ServiceFeature[];
  heading?: string;
  description?: string;
};

export function ServiceCapabilities({
  capabilities,
  heading = "Core Service Offerings &amp; Scope",
  description = "We provide comprehensive implementations including clean codebases, security sweeps, deployment configs, and ongoing technical maintenance.",
}: ServiceCapabilitiesProps) {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="service-section service-section--alt">
      <div className="section-shell">
        <div className="service-section__header mb-14">
          <p className="service-section__eyebrow service-section__eyebrow--center" data-reveal>
            Capabilities
          </p>
          <h2 className="service-section__title" data-reveal>
            {heading}
          </h2>
          <p className="service-section__description" data-reveal>
            {description}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <article key={item.title} className="service-card" data-reveal>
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

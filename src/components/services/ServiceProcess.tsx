"use client";

import { useSectionReveal } from "@/lib/useSectionReveal";
import { ServiceProcessStep } from "@/data/services/serviceTypes";

type ServiceProcessProps = {
  steps: ServiceProcessStep[];
};

export function ServiceProcess({ steps }: ServiceProcessProps) {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="service-section service-section--alt">
      <div className="section-shell">
        <div className="service-section__header mb-16">
          <p className="service-section__eyebrow service-section__eyebrow--center" data-reveal>
            Our Methodology
          </p>
          <h2 className="service-section__title" data-reveal>
            Step-by-Step Delivery Process
          </h2>
          <p className="service-section__description" data-reveal>
            A structured path from requirements gathering to active deployment.
          </p>
        </div>

        <div className="service-process mx-auto max-w-5xl">
          <div className="service-process__line" aria-hidden="true">
            <span className="service-process__line-fill" />
          </div>

          <div className="service-process__steps">
            {steps.map((item) => (
              <div key={item.step} className="service-process__step" data-reveal>
                <span className="service-process__step-circle">{item.step}</span>
                <div className="service-process__step-body">
                  <h3 className="service-process__step-title">{item.title}</h3>
                  <p className="service-process__step-text">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { ServiceUseCase } from "@/data/services/serviceTypes";

type ServiceUseCasesProps = {
  useCases: ServiceUseCase[];
};

export function ServiceUseCases({ useCases }: ServiceUseCasesProps) {
  const sectionRef = useSectionReveal<HTMLElement>();

  if (!useCases || useCases.length === 0) return null;

  return (
    <section ref={sectionRef} className="service-section">
      <div className="section-shell">
        <div className="service-section__header mb-14">
          <p className="service-section__eyebrow service-section__eyebrow--center" data-reveal>
            Use Cases
          </p>
          <h2 className="service-section__title" data-reveal>
            Real-World Impact &amp; Scenarios
          </h2>
          <p className="service-section__description" data-reveal>
            See how our tailored solutions resolve operational issues and optimize processes across
            industries.
          </p>
        </div>

        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          {useCases.map((useCase, index) => (
            <div key={index} className="service-usecase" data-reveal>
              <h3 className="service-usecase__title">Scenario: {useCase.title}</h3>

              <div className="grid gap-6 sm:grid-cols-3">
                <div className="service-usecase__column">
                  <h4 className="service-usecase__column-kicker service-usecase__column-kicker--problem">
                    <AlertCircle aria-hidden="true" />
                    The Problem
                  </h4>
                  <p className="service-usecase__column-text">{useCase.problem}</p>
                </div>
                <div className="service-usecase__column">
                  <h4 className="service-usecase__column-kicker service-usecase__column-kicker--solution">
                    <CheckCircle2 aria-hidden="true" />
                    The Solution
                  </h4>
                  <p className="service-usecase__column-text">{useCase.solution}</p>
                </div>
                <div className="service-usecase__column">
                  <h4 className="service-usecase__column-kicker service-usecase__column-kicker--benefit">
                    <TrendingUp aria-hidden="true" />
                    Operational Benefit
                  </h4>
                  <p className="service-usecase__column-text">{useCase.benefit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

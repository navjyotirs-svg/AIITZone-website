"use client";

import { ArrowRight } from "lucide-react";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceOverview } from "@/components/services/ServiceOverview";
import { ServiceCapabilities } from "@/components/services/ServiceCapabilities";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { ServiceUseCases } from "@/components/services/ServiceUseCases";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { FAQSection } from "@/components/faq/FAQSection";
import { ServiceRevealSection } from "@/components/services/ServiceRevealSection";
import { LeadFormLoader } from "@/components/LeadFormLoader";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import type { ServicePageData } from "@/data/services/serviceTypes";

type ServiceDetailContentProps = {
  data: ServicePageData;
  related: ServicePageData[];
  breadcrumbParent?: { label: string; href: string };
  ctaParam?: "service" | "solution";
  overviewEyebrow?: string;
  capabilitiesHeading?: string;
  capabilitiesDescription?: string;
  benefitsHeading?: string;
  benefitsDescription?: string;
  ctaEyebrow?: string;
  ctaTitle?: string;
  ctaDescription?: string;
  relatedTitle?: string;
  relatedHrefBase?: string;
  relatedLinkLabel?: string;
};

export function ServiceDetailContent({
  data: service,
  related,
  breadcrumbParent = { label: "Services", href: "/services" },
  ctaParam = "service",
  overviewEyebrow = "Service Overview",
  capabilitiesHeading = "Core Service Offerings &amp; Scope",
  capabilitiesDescription = "We provide comprehensive implementations including clean codebases, security sweeps, deployment configs, and ongoing technical maintenance.",
  benefitsHeading = "Measurable Business Benefits",
  benefitsDescription = "What the business gains after the solution is live — faster operations, fewer errors, and a clearer view of performance.",
  ctaEyebrow = "Start your digital transformation",
  ctaTitle = "Let's build a software solution tailored to your business operations",
  ctaDescription = "Discuss your project with our engineering team, request a scope estimate, or book a live product demonstration.",
  relatedTitle = "Explore Related Solutions",
  relatedHrefBase = "/services",
  relatedLinkLabel = "Explore service",
}: ServiceDetailContentProps) {
  return (
    <main className="min-w-0">
      {/* 1. Detail Hero */}
      <ServiceHero
        category={service.category}
        eyebrow={service.eyebrow}
        headline={service.heroHeadline}
        description={service.heroDescription}
        primaryCTA={service.primaryCTA}
        secondaryCTA={service.secondaryCTA}
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
        imagePosition={service.heroImagePosition}
        breadcrumbParent={breadcrumbParent}
        ctaParam={ctaParam}
      />

      {/* 2. Overview & Problem Solver */}
      <ServiceOverview
        eyebrow={overviewEyebrow}
        title={service.overviewTitle}
        descriptions={service.overviewDescription}
        problems={service.problems}
      />

      {/* 3. Capabilities / Modules Grid */}
      <ServiceCapabilities
        heading={capabilitiesHeading}
        description={capabilitiesDescription}
        capabilities={service.capabilities}
      />

      {/* 3.5 Business Benefits */}
      <ServiceBenefits
        heading={benefitsHeading}
        description={benefitsDescription}
        benefits={service.benefits}
      />

      {/* 4. Use Cases Details */}
      <ServiceUseCases useCases={service.useCases} />

      {/* 5. Delivery Process Timeline */}
      <ServiceProcess steps={service.process} />

      {/* 6. Technology Stack & Deliverables */}
      {(service.technologies && service.technologies.length > 0) ||
      (service.deliverables && service.deliverables.length > 0) ? (
        <ServiceRevealSection className="service-tech">
          <div className="section-shell grid gap-12 lg:grid-cols-2">
            {service.technologies && service.technologies.length > 0 ? (
              <div data-reveal>
                <h3 className="service-tech__column-title">
                  <span className="service-tech__deliverable-dot" aria-hidden="true" />
                  Technology Stack &amp; Frameworks
                </h3>
                <div className="service-tech__badges">
                  {service.technologies.map((tech) => (
                    <span key={tech} className="service-tech__badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {service.deliverables && service.deliverables.length > 0 ? (
              <div data-reveal>
                <h3 className="service-tech__column-title">
                  <span className="service-tech__deliverable-dot" aria-hidden="true" />
                  Project Deliverables
                </h3>
                <ul className="grid gap-3">
                  {service.deliverables.map((deliv, index) => (
                    <li key={index} className="service-tech__deliverable">
                      <span className="service-tech__deliverable-dot" aria-hidden="true" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </ServiceRevealSection>
      ) : null}

      {/* 7. FAQs Accordion */}
      <FAQSection
        serviceSlug={service.slug}
        serviceName={service.title}
        serviceCategory={service.category}
        originalFAQs={service.FAQs}
      />

      {/* 8. Related Solutions */}
      {related.length > 0 ? (
        <ServiceRevealSection className="service-section service-section--alt">
          <div className="section-shell">
            <div className="service-section__header service-section__header--left mb-10">
              <h2 className="service-section__title" data-reveal>
                {relatedTitle}
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <OptimizedLink
                  key={item.id}
                  href={`${relatedHrefBase}/${item.slug}`}
                  className="service-related__card"
                  data-reveal
                >
                  <span className="service-related__category">{item.category}</span>
                  <h3 className="service-related__title">{item.eyebrow}</h3>
                  <p className="service-related__text line-clamp-2">{item.heroDescription}</p>
                  <span className="service-related__link">
                    {relatedLinkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </OptimizedLink>
              ))}
            </div>
          </div>
        </ServiceRevealSection>
      ) : null}

      {/* 9. Final Contact CTA */}
      <ServiceRevealSection className="service-cta">
        <div className="section-shell grid gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:py-24">
          <SectionHeader
            eyebrow={ctaEyebrow}
            title={ctaTitle}
            description={ctaDescription}
            dataReveal
          />
          <div className="service-cta__panel" data-reveal>
            <LeadFormLoader source={`${service.category} - ${service.eyebrow}`} />
          </div>
        </div>
      </ServiceRevealSection>
    </main>
  );
}

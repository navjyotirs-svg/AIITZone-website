import { CheckCircle2, Play } from "lucide-react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/Buttons";
import { CardGrid } from "@/components/CardGrid";
import { LiveHeroGradient } from "@/components/hero/LiveHeroGradient";
import { HeroTechnologyVisualLoader } from "@/components/hero-technology/HeroTechnologyVisualLoader";
import { MotionSection } from "@/components/MotionSection";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQSectionLoader } from "@/components/faq/FAQSectionLoader";
import { DevelopmentProcessSectionLoader } from "@/components/development-process/DevelopmentProcessSectionLoader";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import {
  company,
  differentiators,
  landingIndustries,
  landingProducts,
  landingServices,
  portfolioItems,
} from "@/data/siteData";
import { WhyNavjyotiBrandHeading } from "@/components/WhyNavjyotiBrandHeading";
import { ProjectEstimateSection } from "@/components/home/ProjectEstimateSection";
import { BusinessPackagesSection } from "@/components/packages/BusinessPackagesSection";
import { DigitalGrowthSection } from "@/components/digital-growth/DigitalGrowthSection";


const capabilityBadges = ["Custom-Built Solutions", "Scalable Architecture", "Dedicated Support", "Industry-Focused Delivery"];

export const metadata: Metadata = createPageMetadata({
  title: "Navjyoti Technology | Software, AI & Digital Solutions – AIITZone",
  description:
    "Navjyoti delivers software development, AI automation, ERP, CRM, HRMS, web and mobile solutions through AIITZone.com for businesses in Gurugram and beyond.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section id="top" className="homepage-hero relative isolate overflow-visible">
        <LiveHeroGradient />
        <div className="hero-shell hero-layout relative z-10">
          <div className="hero-copy max-w-3xl">
            <p className="hero-eyebrow">
              <span aria-hidden="true" />
              Navjyoti Technology — Software Development Company in Gurugram · AIITZone.com
            </p>
            <h1 className="hero-title text-balance font-display font-bold text-white">
              <span>Navjyoti Technology Solutions</span>
              <span>for <strong className="text-gradient font-bold">Modern Businesses</strong></span>
            </h1>
            <p className="hero-description">
              Through AIITZone.com, Navjyoti delivers software development, AI automation, ERP, CRM, HRMS, web and mobile solutions for businesses in Gurugram, Delhi NCR and across India.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-200/90">
              AIITZone.com is Navjyoti Global Solutions Pvt. Ltd.&apos;s dedicated technology and digital solutions platform — enterprise software, AI agents, workflow automation and digital transformation for growing businesses. <span className="font-semibold text-white">AIITZone — Navjyoti&apos;s Technology Platform.</span>
            </p>
            <p id="entity-definition" className="mt-4 text-sm leading-6 text-slate-200/80">
              AIITZone is Navjyoti&apos;s technology and digital solutions platform for enterprise software, AI, web applications, ERP, HRMS, automation and industry-specific digital solutions.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/book-demo" className="w-full sm:w-auto">Book Free Consultation</ButtonLink>
              <ButtonLink href="/request-quote" variant="secondary" className="w-full sm:w-auto">Request Quote</ButtonLink>
              <ButtonLink href="/portfolio" variant="ghost" className="w-full sm:w-auto"><Play className="h-4 w-4" /> Watch Demo</ButtonLink>
            </div>
            <div className="hero-capabilities">
              {capabilityBadges.map((badge) => (
                <div key={badge}>
                  <CheckCircle2 aria-hidden="true" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          <HeroTechnologyVisualLoader />
        </div>
      </section>


      <MotionSection className="py-20">
        <div className="section-shell">
          <WhyNavjyotiBrandHeading
            title="Premium software delivery with practical business sense"
            description="Inspired by product-led SaaS clarity, enterprise service depth, proof-led growth marketing, and consultative IT delivery, our approach is tailored for Indian businesses that need technology to work every day."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-slate-900">
                  <Icon className="h-7 w-7 text-brand" />
                  <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <CardGrid
        eyebrow="Services"
        title="Digital capabilities for modern businesses"
        description="From web platforms and commerce systems to enterprise software, AI, cloud and industry-focused applications."
        items={landingServices.map(({ icon, ...rest }) => (void icon, rest))}
        ctaHref="/services"
        ctaLabel="View All Services"
        variant="landing"
      />

      <CardGrid
        eyebrow="Industries"
        title="Technology designed around real industry workflows"
        description="We adapt software, automation and reporting around the operational requirements of each business sector."
        items={landingIndustries.map(({ icon, ...rest }) => (void icon, rest))}
        ctaHref="/industries"
        ctaLabel="Explore Industries"
        variant="landing"
      />

      <DevelopmentProcessSectionLoader />

      <MotionSection className="bg-slate-950 py-20 text-white">
        <div className="section-shell">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="Portfolio"
              title="Selected work built around outcomes"
              description="Every project is planned around business process clarity, user adoption, and measurable operational gains."
              dark
            />
            <ButtonLink href="/portfolio" variant="secondary">View Portfolio</ButtonLink>
          </div>
          <div className="grid gap-5 lg:grid-cols-4">
            {portfolioItems.map((item) => (
              <article key={item.title} className="premium-visual-card group rounded-lg border border-white/10 bg-white/8 p-5">
                <PremiumCardImage src={item.image} alt={item.title} />
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-aqua">{item.category}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.result}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <CardGrid
        eyebrow="Ready-to-Deploy Solutions"
        title="Configurable software platforms ready for demonstration"
        description="Launch with proven modules, then configure workflows, permissions, integrations and reporting around your operations."
        items={landingProducts.map(({ icon, ...rest }) => (void icon, rest))}
        ctaHref="/products"
        ctaLabel="View All Solutions"
        variant="landing"
      />

      <BusinessPackagesSection />

      <DigitalGrowthSection />

      <TestimonialsSection />

      <ProjectEstimateSection />

      <FAQSectionLoader alternativeHeading={true} />


    </>
  );
}

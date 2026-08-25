import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { TestimonialShowcase } from "@/components/testimonials/TestimonialShowcase";
import { createPageMetadata } from "@/lib/seo";
import { pricing } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "Website & Software Pricing",
  description:
    "Website development and custom software pricing packages for startups, SMEs, schools, hospitals, restaurants, and enterprises.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <MarketingPage
      eyebrow="Pricing"
      title="Transparent starting packages for websites and software"
      description="Use these as planning anchors. ERP, CRM, mobile app, and automation projects receive a custom scope after discovery."
    >
      <MotionSection className="py-20">
        <div className="section-shell grid gap-5 lg:grid-cols-4">
          {pricing.map((plan) => (
            <article key={plan.name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
              <h2 className="font-display text-xl font-bold">{plan.name}</h2>
              <p className="mt-3 font-display text-3xl font-bold text-brand">{plan.price}</p>
              <p className="mt-3 min-h-20 text-sm leading-7 text-slate-600 dark:text-slate-300">{plan.description}</p>
              <ul className="mt-5 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-aqua" /> {feature}</li>
                ))}
              </ul>
              <ButtonLink href="/request-quote" className="mt-6 w-full">Get Quote</ButtonLink>
            </article>
          ))}
        </div>
      </MotionSection>

      <TestimonialShowcase />
    </MarketingPage>
  );
}

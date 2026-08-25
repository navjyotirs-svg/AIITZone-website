import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Web & Digital Experience",
  description:
    "High-performance websites, web applications and conversion journeys designed for speed, accessibility, SEO and business growth.",
  path: "/services/web-digital-experience",
});

const childLinks = [
  { label: "Website Development", href: "/services/website-development" },
  { label: "Web Application Development", href: "/services/web-application-development" },
  { label: "Website Maintenance", href: "/services/website-maintenance" },
];

export default function WebDigitalExperiencePage() {
  return (
    <>
      <MarketingPage
        eyebrow="Web & Digital Experience"
        title="High-performance websites and web applications"
        description="From corporate websites and landing pages to full-stack web applications built on Next.js architecture with SEO, accessibility and conversion built in."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Available solutions"
              title="Explore our web and digital services"
              description="Every service is designed for speed, accessibility and measurable business outcomes."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {childLinks.map((link) => (
                <OptimizedLink
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white dark:bg-slate-800"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </OptimizedLink>
              ))}
            </div>
          </div>
        </MotionSection>
      </MarketingPage>
    </>
  );
}
import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "AI & Automation",
  description:
    "Intelligent assistants, workflow automation and connected data systems that reduce repetitive work and improve responsiveness.",
  path: "/services/ai-automation",
});

const childLinks = [
  { label: "AI Customer Support", href: "/solutions/ai-customer-support" },
  { label: "AI Lead Qualification", href: "/solutions/ai-lead-qualification" },
  { label: "AI Recruitment", href: "/solutions/ai-recruitment" },
  { label: "AI Knowledge Assistant", href: "/solutions/ai-knowledge-assistant" },
  { label: "AI Workflow Automation", href: "/solutions/ai-workflow-automation" },
];

export default function AiAutomationPage() {
  return (
    <>
      <MarketingPage
        eyebrow="AI & Automation"
        title="Intelligent assistants and workflow automation"
        description="Deploy AI agents, chatbots, recruitment assistants, lead qualification and workflow automation that reduce repetitive work and improve responsiveness."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Available solutions"
              title="Explore our AI and automation services"
              description="Every service is designed to reduce manual effort and improve operational responsiveness."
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
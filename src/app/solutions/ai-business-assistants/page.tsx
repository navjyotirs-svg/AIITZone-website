import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { Sparkles } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = createPageMetadata({
  title: "AI Business Assistants",
  description:
    "Configurable AI assistants for customer support, recruitment, lead qualification, internal knowledge and workflow automation.",
  path: "/solutions/ai-business-assistants",
});

const modules = [
  "Customer support",
  "Recruitment",
  "Lead qualification",
  "Knowledge assistant",
  "Workflow automation",
];

export default function AiBusinessAssistantsPage() {
  return (
    <>
      <MarketingPage
        eyebrow="AI Business Assistants"
        title="Configurable AI assistants for your business"
        description="Launch with proven AI modules for customer support, recruitment, lead qualification, knowledge and workflow automation, then configure workflows and integrations around your operations."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Modules"
              title="Core AI modules included"
              description="Every AI business assistant deployment includes the modules needed to automate repetitive work and improve responsiveness."
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <div key={module} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                  <Sparkles className="h-5 w-5 shrink-0 text-brand" />
                  <span className="text-sm font-medium text-[var(--text-primary)]">{module}</span>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      </MarketingPage>
    </>
  );
}
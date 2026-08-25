import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Pricing & Engagement Models",
  description:
    "How AIITZone estimates and engages software projects - fixed scope, milestone-based, dedicated team, MVP, and maintenance models.",
  path: "/resources/pricing",
});

const models = [
  {
    name: "Fixed-Scope Project",
    bestFor: "Websites and clearly defined builds",
    description:
      "A defined scope, fixed deliverables, and an agreed budget for projects where requirements are clear from the start.",
    features: ["Fixed scope document", "Defined deliverables", "Agreed timeline", "Change control process"],
  },
  {
    name: "Milestone / Sprint Based",
    bestFor: "Larger platforms and staged delivery",
    description:
      "Work is delivered in milestones so you review, approve, and pay as the project progresses with clear checkpoints.",
    features: ["Incremental delivery", "Review checkpoints", "Pace controlled by approvals", "Visible progress"],
  },
  {
    name: "Dedicated Team",
    bestFor: "Ongoing product development",
    description:
      "A dedicated team of engineers and designers works with your roadmap on a long-term engagement.",
    features: ["Dedicated specialists", "Your roadmap drives work", "Direct communication", "Monthly cadence"],
  },
  {
    name: "MVP / Proof of Concept",
    bestFor: "Validating an idea quickly",
    description:
      "A focused, working version of your product to test demand, get feedback, and inform the full build.",
    features: ["Core features only", "Fast to launch", "Feedback driven", "Clear path to scale"],
  },
  {
    name: "Maintenance & Support Retainer",
    bestFor: "Keeping software healthy after launch",
    description:
      "Ongoing bug fixes, enhancements, monitoring, backups, and security updates on a monthly retainer.",
    features: ["Bug fixes", "Enhancement queue", "Monitoring and backups", "Response expectations"],
  },
];

const howItWorks = [
  { title: "Discovery call", description: "We understand your business, workflows, users, and the problem you want to solve." },
  { title: "Requirements review", description: "We clarify modules, integrations, reports, roles, and launch priorities with you." },
  { title: "Structured estimate", description: "You receive a scope document with deliverables, timeline, and pricing model." },
  { title: "Agreement and start", description: "Once the scope is agreed, we confirm the engagement model and begin." },
];

export default function PricingPage() {
  return (
    <MarketingPage
      eyebrow="Pricing and Engagement Models"
      title="A practical way to estimate and engage software projects"
      description="We share a structured estimate after understanding your scope — because a realistic budget needs a real discovery conversation."
    >
      <MotionSection className="py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Engagement models"
            title="Choose how you want to work"
            description="Different projects fit different engagement models. Here is how each one works."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {models.map((model) => (
              <article key={model.name} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">{model.name}</h2>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                  {model.bestFor}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{model.description}</p>
                <ul className="mt-5 grid gap-2">
                  {model.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-white py-20 dark:bg-slate-950/50">
        <div className="section-shell">
          <SectionHeader
            eyebrow="How quoting works"
            title="Discovery first, estimate second"
            align="center"
            description="We clarify your process, users, data, integrations, reports, and launch priorities before finalizing scope. That keeps the budget realistic and the product useful."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {howItWorks.map((step, index) => (
              <article key={step.title} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                <p className="font-display text-3xl font-bold text-[var(--accent-secondary)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">{step.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/request-quote">Request a Project Estimate</ButtonLink>
          </div>
        </div>
      </MotionSection>
    </MarketingPage>
  );
}

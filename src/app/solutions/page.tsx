import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { OptimizedLink } from "@/components/OptimizedLink";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQSection } from "@/components/faq/FAQSection";
import { createPageMetadata } from "@/lib/seo";
import { allSolutionPageData } from "@/data/solutions/solutionsIndex";
import { solutionsMenu } from "@/data/navigation/solutionsMenu";

export const metadata: Metadata = createPageMetadata({
  title: "Business Software Solutions & Platforms | Navjyoti Technology – AIITZone",
  description:
    "Navjyoti's ready-to-configure platforms through AIITZone.com — hospitality, education ERP, healthcare, enterprise operations, HRMS and AI assistants with custom modules and integrations.",
  path: "/solutions",
});

const included = [
  "Role-based access and permissions",
  "Management dashboards and reporting",
  "Payment, SMS, and WhatsApp integrations",
  "Data migration from existing systems",
  "Team training and launch handover",
  "Post-launch support and enhancements",
];

export default function SolutionsPage() {
  return (
    <MarketingPage
      eyebrow="Solutions"
      title="Ready-to-configure software platforms"
      description="Start with a proven business platform and customize modules, workflows, permissions, reporting, and integrations around your organization."
    >
      {/* Category cards */}
      <MotionSection className="py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Platform categories"
            title="One platform for every operating area"
            description="Each category bundles the workflows and reporting your team needs, ready to configure for your business."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {(solutionsMenu.groups ?? []).map((group) => (
              <article key={group.id} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">{group.title}</h2>
                <ul className="mt-4 grid gap-2">
                  {group.items.slice(0, 4).map((item) => (
                    <li key={item.id}>
                      <OptimizedLink href={item.href} className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-secondary)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        {item.label}
                      </OptimizedLink>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Platform catalog */}
      <MotionSection className="bg-white py-20 dark:bg-slate-950/50">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Featured platforms"
            title="Platforms ready to configure"
            description="Walk through any platform, review its modules, and plan the configuration for your business."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {allSolutionPageData.map((platform) => (
              <OptimizedLink
                key={platform.slug}
                href={`/solutions/${platform.slug}`}
                className="group flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                  {platform.category}
                </span>
                <h2 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">{platform.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{platform.heroDescription}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[var(--accent-primary)]">
                  Explore platform
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </OptimizedLink>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Included with every platform */}
      <MotionSection className="py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeader
            eyebrow="Every platform includes"
            title="Configured, not just delivered"
            description="Platforms ship with the foundations your team needs to operate confidently from day one."
          />
          <ul className="grid gap-3">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </MotionSection>

      {/* Customization, integration, deployment */}
      <MotionSection className="bg-white py-20 dark:bg-slate-950/50">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Make it yours"
            title="Customize, integrate, deploy"
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Customize",
                description: "Adjust modules, workflows, roles, fields, and reports to match exactly how your business operates.",
              },
              {
                title: "Integrate",
                description: "Connect payments, SMS, WhatsApp, accounting, and third-party systems your team already uses.",
              },
              {
                title: "Deploy and support",
                description: "Staged deployment with training, documentation, monitoring, backups, and an ongoing support path.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* FAQs */}
      <MotionSection className="py-20">
        <div className="section-shell">
          <FAQSection alternativeHeading />
        </div>
      </MotionSection>
    </MarketingPage>
  );
}

import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { createPageMetadata } from "@/lib/seo";
import { caseStudies } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "Case Studies",
  description:
    "Read case studies on ERP, POS, healthcare, CRM and digital transformation delivered by AIITZone — Navjyoti Global Solutions Pvt. Ltd.",
  path: "/resources/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <MarketingPage
      eyebrow="Case Studies"
      title="Proof-led software delivery with clear business results"
      description="Each engagement starts with a business problem and ends with workflows, dashboards, and measurable improvements."
    >
      <MotionSection className="py-20">
        <div className="section-shell grid gap-5">
          {caseStudies.map((item) => (
            <article key={item.title} className="grid gap-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] md:grid-cols-4">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] md:col-span-4">
                {item.title}
              </h2>
              <Info title="Problem" text={item.problem} />
              <Info title="Solution" text={item.solution} />
              <Info title="Technology" text={item.technology} />
              <Info title="Result" text={item.result} />
            </article>
          ))}
        </div>
      </MotionSection>
    </MarketingPage>
  );
}

function Info({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4 dark:bg-white/5">
      <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{text}</p>
    </div>
  );
}

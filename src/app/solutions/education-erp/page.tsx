import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Education ERP",
  description:
    "Configurable education ERP platforms for schools, colleges and universities covering admissions, academics, attendance, fees, examinations and multi-campus reporting.",
  path: "/solutions/education-erp",
});

const editions = [
  {
    label: "School ERP",
    href: "/services/school-erp",
    description: "Admissions, attendance, fees, parent communication and academic workflows for K-12 schools.",
  },
  {
    label: "College ERP",
    href: "/services/college-erp",
    description: "Department workflows, semester management, examinations, student records and finance for colleges.",
  },
  {
    label: "University ERP",
    href: "/services/university-erp",
    description: "Multi-campus governance, admissions, academic workflows, approvals and analytics for universities.",
  },
];

const coreModules = [
  "Admissions",
  "Student records",
  "Attendance",
  "Fees",
  "Examinations",
  "Multi-campus reporting",
];

export default function EducationErpPage() {
  return (
    <>
      <MarketingPage
        eyebrow="Education ERP"
        title="Flexible education platforms for schools, colleges and universities"
        description="Start with a proven education platform and configure admissions, academics, attendance, fees, examinations and reporting for your institution."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Editions"
              title="Dedicated editions for every education level"
              description="Each edition is tailored to the operational requirements of schools, colleges and universities while sharing a common core platform."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {editions.map((edition) => (
                <article key={edition.label} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                  <GraduationCap className="h-8 w-8 text-brand" />
                  <h2 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">{edition.label}</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{edition.description}</p>
                  <OptimizedLink href={edition.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    View {edition.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </OptimizedLink>
                </article>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection className="bg-white py-20 dark:bg-slate-950/50">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Core modules"
              title="Common capabilities across all editions"
              description="Every education ERP edition includes the foundational modules your institution needs to operate efficiently."
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {coreModules.map((module) => (
                <div key={module} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" />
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
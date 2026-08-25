import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight, HeartPulse } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Healthcare Management Platform",
  description:
    "Healthcare software with configurable workflows for hospitals and clinics covering patients, appointments, OPD, IPD, pharmacy, laboratory and billing.",
  path: "/solutions/healthcare-management",
});

const editions = [
  {
    label: "Hospital Management System",
    href: "/services/hospital-management-system",
    description: "OPD, IPD, pharmacy, laboratory, billing and patient records for hospitals.",
  },
  {
    label: "Clinic Management",
    href: "/services/clinic-management",
    description: "Appointments, prescriptions, patient history, billing and follow-ups for clinics.",
  },
];

const coreModules = [
  "Patients",
  "Appointments",
  "OPD/IPD",
  "Pharmacy",
  "Laboratory",
  "Billing",
];

export default function HealthcareManagementPage() {
  return (
    <>
      <MarketingPage
        eyebrow="Healthcare Management"
        title="Healthcare software with configurable workflows"
        description="Launch with proven modules for patient management, appointments, pharmacy, laboratory and billing, then configure workflows for hospitals and clinics."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Editions"
              title="Dedicated editions for hospitals and clinics"
              description="Each edition is tailored to the operational requirements of hospitals and clinics while sharing a common core platform."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {editions.map((edition) => (
                <article key={edition.label} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                  <HeartPulse className="h-8 w-8 text-brand" />
                  <h2 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">{edition.label}</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{edition.description}</p>
                  <OptimizedLink href={edition.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    View {edition.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </OptimizedLink>
                </article>
              ))}
            </div>

            <div className="mt-12">
              <SectionHeader
                eyebrow="Core modules"
                title="Common capabilities across editions"
                description="Every healthcare management edition includes the foundational modules for patient care and operations."
              />
              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {coreModules.map((module) => (
                  <div key={module} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                    <HeartPulse className="h-5 w-5 shrink-0 text-brand" />
                    <span className="text-sm font-medium text-[var(--text-primary)]">{module}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionSection>
      </MarketingPage>
    </>
  );
}
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { IndustryCard } from "@/components/industries/IndustryCard";
import { LeadFormLoader } from "@/components/LeadFormLoader";
import { MotionSection } from "@/components/MotionSection";
import { OptimizedLink } from "@/components/OptimizedLink";
import { SectionHeader } from "@/components/SectionHeader";
import { industryNavigation } from "@/data/industries/industryNavigation";
import { industries } from "@/data/siteData";

const coreSlugs = new Set(industryNavigation.map((item) => item.slug));
const otherIndustries = industries.filter((item) => !coreSlugs.has(item.slug));

export function IndustriesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navjyoti-radial py-20">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="section-shell relative">
          <div className="max-w-4xl min-w-0">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-aqua">
              Industries
            </p>
            <h1 className="max-w-full break-words font-display text-3xl font-bold leading-tight tracking-normal text-slate-950 dark:text-white sm:text-4xl md:text-6xl">
              Industry software shaped around real operating workflows
            </h1>
            <p className="mt-6 max-w-3xl break-words text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Every industry has different daily pressure points. We design
              modules, dashboards, automation, and reporting around those
              realities for restaurants, hotels, schools, colleges,
              universities, hospitals, clinics, and manufacturers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book-demo" className="w-full sm:w-auto">
                Book Free Consultation
              </ButtonLink>
              <ButtonLink href="/request-quote" variant="secondary" className="w-full sm:w-auto">
                Request Quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="py-20">
        <div className="section-shell">
          <div className="mb-10 max-w-3xl">
            <SectionHeader
              eyebrow="Solutions"
              title="Built for measurable business outcomes"
              description="Each industry entry combines focused modules, secure engineering, automation, analytics, and support so your team can operate with confidence."
            />
          </div>
          <div className="industry-card-grid grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {industryNavigation.map((item) => (
              <IndustryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </MotionSection>

      {otherIndustries.length > 0 ? (
        <MotionSection className="border-t border-[var(--border-subtle)] bg-[var(--surface-secondary)] py-20">
          <div className="section-shell">
            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <SectionHeader
                eyebrow="More Industries"
                title="Software for every sector we serve"
                description="We also build tailored systems for enterprises, organizations, and high-growth sectors."
              />
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherIndustries.map((item) => (
                <li key={item.slug}>
                  <OptimizedLink
                    href={`/industries/${item.slug}`}
                    className="group flex min-h-[72px] items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-5 py-4 shadow-[var(--shadow-sm)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:shadow-[var(--shadow-md)]"
                  >
                    <span className="text-sm font-bold text-[var(--text-primary)] transition duration-200 group-hover:text-[var(--accent-primary)]">
                      {item.title}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-primary)]" />
                  </OptimizedLink>
                </li>
              ))}
            </ul>
          </div>
        </MotionSection>
      ) : null}

      <MotionSection className="bg-slate-950 py-20 text-white">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeader
            eyebrow="Start a conversation"
            title="Tell us which industry you operate in."
            description="Share your requirement and our team will recommend the right modules, integrations, and implementation approach for your sector."
          />
          <div className="rounded-lg border border-white/10 bg-white/8 p-6">
            <LeadFormLoader source="Industries Overview" />
          </div>
        </div>
      </MotionSection>
    </>
  );
}

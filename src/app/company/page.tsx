import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";
import { companyMenu } from "@/data/navigation/companyMenu";
import { companyStats } from "@/data/company/companyData";

export const metadata: Metadata = createPageMetadata({
  title: "Company",
  description:
    "Learn how AIITZone — the technology brand of Navjyoti Global Solutions Pvt. Ltd. — combines enterprise discipline, AI-ready engineering and post-launch support for growing businesses in India and globally.",
  path: "/company",
});

export default function CompanyHubPage() {
  return (
    <CompanyPageShell gradientVariant="default">
      {/* Hero Section */}
      <section className="text-center pt-4 pb-12 max-w-4xl mx-auto">
        <CompanyEyebrow className="justify-center">COMPANY OVERVIEW</CompanyEyebrow>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl text-balance">
          A product-minded software partner <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 dark:from-cyan-400 dark:via-blue-400 dark:to-emerald-400 bg-clip-text text-transparent">for growing businesses</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-8 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          AIITZone — the technology brand of Navjyoti Global Solutions Pvt. Ltd. — combines enterprise discipline, AI-ready engineering and post-launch support to help businesses replace manual work with modern software.
        </p>
        <div className="mt-8 flex justify-center">
          <CompanyCTAGroup
            primaryLabel="Book Free Consultation"
            primaryHref="/book-demo"
            secondaryLabel="Request Quote"
            secondaryHref="/request-quote"
          />
        </div>
      </section>

      {/* Grid of 7 Company Destinations */}
      <section className="my-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <CompanyEyebrow className="justify-center">INSIDE AIITZONE</CompanyEyebrow>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
            Explore our company section
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Learn about our team, process, technology stack, careers, and guiding principles.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {companyMenu.items.map((item) => {
            const Icon = item.icon;
            return (
              <OptimizedLink
                key={item.id}
                href={item.href}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                    {Icon ? <Icon className="h-6 w-6" aria-hidden="true" /> : null}
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                  <span>Explore Section</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </OptimizedLink>
            );
          })}
        </div>
      </section>

      {/* Verified Stats */}
      <section className="my-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {companyStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div>
                <Icon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                <p className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                  {stat.value}
                </p>
                <h4 className="mt-1 font-display text-xs font-bold text-cyan-700 dark:text-cyan-400">
                  {stat.label}
                </h4>
                <p className="mt-2 text-[11px] leading-5 text-slate-600 dark:text-slate-300">
                  {stat.subtext}
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </CompanyPageShell>
  );
}

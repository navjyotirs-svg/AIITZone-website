import type { Metadata } from "next";
import { Globe, Sparkles } from "lucide-react";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { createPageMetadata } from "@/lib/seo";
import { coreValues } from "@/data/company/companyData";

export const metadata: Metadata = createPageMetadata({
  title: "Mission, Vision & Core Values",
  description:
    "Discover the mission, vision and core values of AIITZone and Navjyoti Global Solutions Pvt. Ltd. — integrity, ownership, quality first and customer focus.",
  path: "/company/mission-vision-values",
});

export default function MissionVisionValuesPage() {
  return (
    <CompanyPageShell gradientVariant="emerald">
      {/* Hero Section */}
      <section className="text-center pt-4 pb-12 max-w-4xl mx-auto">
        <CompanyEyebrow className="justify-center">WHAT GUIDES US</CompanyEyebrow>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight dark:text-white dark:text-white text-slate-900 sm:text-5xl lg:text-6xl text-balance">
          Building technology with <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">purpose and discipline</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-8 dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl mx-auto">
          Our mission, vision, and core values define how we engineer software, communicate with clients, and support organizations for the long term.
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

      {/* Mission & Vision Section */}
      <section className="my-16 grid gap-8 md:grid-cols-2">
        {/* Mission Card */}
        <div className="relative overflow-hidden rounded-3xl border dark:border-cyan-500/30 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/90 p-8 sm:p-10 shadow-2xl backdrop-blur-md dark:border-cyan-500/30 dark:bg-slate-900/90 border-slate-200 bg-white">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl dark:bg-cyan-500/15 text-cyan-400 mb-6">
            <Sparkles className="h-7 w-7" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">OUR MISSION</span>
          <h2 className="mt-2 font-display text-2xl font-bold dark:text-white dark:text-white text-slate-900">
            Empower organizations through practical technology
          </h2>
          <p className="mt-4 text-sm leading-7 dark:text-slate-300 dark:text-slate-300 text-slate-600">
            Deliver practical, secure, and reliable software solutions that help organisations work smarter, eliminate manual overhead, and serve people better every day.
          </p>
        </div>

        {/* Vision Card */}
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/90 p-8 sm:p-10 shadow-2xl backdrop-blur-md dark:border-emerald-500/30 dark:bg-slate-900/90 border-slate-200 bg-white">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 mb-6">
            <Globe className="h-7 w-7" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">OUR VISION</span>
          <h2 className="mt-2 font-display text-2xl font-bold dark:text-white dark:text-white text-slate-900">
            Become a trusted long-term technology partner
          </h2>
          <p className="mt-4 text-sm leading-7 dark:text-slate-300 dark:text-slate-300 text-slate-600">
            Become a trusted technology partner recognised for quality, clarity, scalability, and measurable business impact across India and global markets.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="my-20">
        <div className="text-center max-w-3xl mx-auto">
          <CompanyEyebrow className="justify-center">OUR CORE VALUES</CompanyEyebrow>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold dark:text-white dark:text-white text-slate-900">
            Eight principles that shape our work
          </h2>
          <p className="mt-4 text-base dark:text-slate-300 dark:text-slate-300 text-slate-600">
            Every project, line of code, and client interaction is guided by these foundational values.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="group relative flex flex-col justify-between rounded-3xl border dark:border-slate-800 dark:bg-slate-900/80 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:dark:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl dark:bg-cyan-500/15 text-cyan-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold dark:text-white dark:text-white text-slate-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                    {value.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-12 dark:bg-cyan-500/30 group-hover:w-full group-hover:bg-cyan-400 transition-all duration-300" />
              </div>
            );
          })}
        </div>
      </section>
    </CompanyPageShell>
  );
}

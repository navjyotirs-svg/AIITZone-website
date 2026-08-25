import type { Metadata } from "next";
import { CheckCircle2, Users, Award, Zap, Quote } from "lucide-react";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { createPageMetadata } from "@/lib/seo";
import { teamDisciplines, teamPrinciples } from "@/data/company/companyData";

export const metadata: Metadata = createPageMetadata({
  title: "Our Team",
  description:
    "Meet the product-minded engineering, UI/UX, QA and delivery team behind AIITZone — Navjyoti Global Solutions Pvt. Ltd.",
  path: "/company/team",
});

export default function OurTeamPage() {
  return (
    <CompanyPageShell gradientVariant="top-left">
      {/* Hero Section */}
      <section className="grid gap-12 lg:grid-cols-12 lg:items-center pt-4 pb-12">
        <div className="lg:col-span-7">
          <CompanyEyebrow>OUR TEAM</CompanyEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight dark:text-white dark:text-white text-slate-900 sm:text-5xl lg:text-6xl text-balance">
            A product-minded team <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">behind every solution</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-8 dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl">
            From strategy to support, our team works together with one goal: to build practical software that helps businesses run smarter and grow faster.
          </p>
          <CompanyCTAGroup
            primaryLabel="Book Free Consultation"
            primaryHref="/book-demo"
            secondaryLabel="Explore Careers"
            secondaryHref="/company/careers"
          />
        </div>

        {/* Hero Right: "Our team at a glance" Panel */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border dark:border-cyan-500/30 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md dark:border-cyan-500/30 dark:bg-slate-900/90 border-slate-200 bg-white">
            <h3 className="font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">
              Our team at a glance
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3.5 rounded-2xl border dark:border-slate-800 dark:bg-slate-950/60 p-4 dark:border-slate-800 border-slate-200 bg-slate-50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl dark:bg-cyan-500/15 text-cyan-400">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold dark:text-white dark:text-white text-slate-900">35+</p>
                  <p className="text-[11px] dark:text-slate-300 dark:text-slate-300 text-slate-600">Product Experts</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border dark:border-slate-800 dark:bg-slate-950/60 p-4 dark:border-slate-800 border-slate-200 bg-slate-50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold dark:text-white dark:text-white text-slate-900">8+</p>
                  <p className="text-[11px] dark:text-slate-300 dark:text-slate-300 text-slate-600">Years Experience</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border dark:border-slate-800 dark:bg-slate-950/60 p-4 dark:border-slate-800 border-slate-200 bg-slate-50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold dark:text-white dark:text-white text-slate-900">150+</p>
                  <p className="text-[11px] dark:text-slate-300 dark:text-slate-300 text-slate-600">Projects Delivered</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border dark:border-slate-800 dark:bg-slate-950/60 p-4 dark:border-slate-800 border-slate-200 bg-slate-50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold dark:text-white dark:text-white text-slate-900">24/7</p>
                  <p className="text-[11px] dark:text-slate-300 dark:text-slate-300 text-slate-600">Support Commitment</p>
                </div>
              </div>
            </div>

            {/* Quote block */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border dark:border-cyan-500/20 dark:bg-cyan-500/10 p-4">
              <Quote className="h-5 w-5 shrink-0 text-cyan-400" />
              <p className="text-xs leading-5 text-cyan-200">
                &ldquo;Great software is built by great people who care about impact.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section: "THE WAY WE WORK" */}
      <section className="my-16">
        <div className="text-center max-w-2xl mx-auto">
          <CompanyEyebrow className="justify-center">THE WAY WE WORK</CompanyEyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold dark:text-white dark:text-white text-slate-900">
            Principles that guide our team
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {teamPrinciples.map((principle) => {
            const Icon = principle.icon;
            return (
              <div
                key={principle.title}
                className="group relative flex flex-col justify-between rounded-2xl border dark:border-slate-800 dark:bg-slate-900/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:dark:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl dark:bg-cyan-500/15 text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold dark:text-white dark:text-white text-slate-900">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                    {principle.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team Disciplines Section: "HOW WE ARE ORGANISED" */}
      <section className="my-20">
        <div className="max-w-3xl">
          <CompanyEyebrow>HOW WE ARE ORGANISED</CompanyEyebrow>
          <h2 className="mt-2 font-display text-3xl font-bold dark:text-white dark:text-white text-slate-900">
            Specialists working as one team
          </h2>
          <p className="mt-3 text-base dark:text-slate-300 dark:text-slate-300 text-slate-600">
            Every client project is supported by dedicated specialists across engineering, design, quality assurance, project delivery, and maintenance.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teamDisciplines.map((dept) => {
            const Icon = dept.icon;
            return (
              <div
                key={dept.id}
                className="group relative flex flex-col justify-between rounded-3xl border dark:border-slate-800 dark:bg-slate-900/80 p-7 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:dark:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl dark:bg-cyan-500/15 text-cyan-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">
                    {dept.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                    {dept.description}
                  </p>

                  <div className="mt-6 pt-4 border-t dark:border-slate-800/80 dark:border-slate-800 border-slate-100">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">Core Capabilities</h4>
                    <ul className="mt-3 grid gap-2">
                      {dept.capabilities.map((cap, index) => (
                        <li key={`${cap}-${index}`} className="flex items-center gap-2 text-xs dark:text-slate-300 dark:text-slate-300 text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </CompanyPageShell>
  );
}

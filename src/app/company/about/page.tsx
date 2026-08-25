import type { Metadata } from "next";
import { Globe, ShieldCheck, Sparkles } from "lucide-react";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { AnimatedCompanyGlobe } from "@/components/company/AnimatedCompanyGlobe";
import { createPageMetadata } from "@/lib/seo";
import { companyStats } from "@/data/company/companyData";
import { differentiators } from "@/data/siteData";
import { ButtonLink } from "@/components/Buttons";

export const metadata: Metadata = createPageMetadata({
  title: "About AIITZone",
  description:
    "Learn about AIITZone — the technology brand of Navjyoti Global Solutions Pvt. Ltd., building enterprise software, AI, websites, ERP, CRM, mobile apps and automation in Gurugram and for India.",
  path: "/company/about",
});

export default function AboutNavjyotiPage() {
  return (
    <CompanyPageShell gradientVariant="default">
      {/* Hero Section */}
      <section className="grid gap-12 lg:grid-cols-12 lg:items-center pt-4 pb-12">
        <div className="lg:col-span-7">
          <CompanyEyebrow>ABOUT NAVJYOTI</CompanyEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight dark:text-white dark:text-white text-slate-900 sm:text-5xl lg:text-6xl text-balance">
            A software partner for <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">ambitious businesses</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-8 dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl">
            AIITZone helps organisations replace disconnected systems and manual workflows with modern software, websites, dashboards, automation, and AI-enabled solutions.
          </p>
          <CompanyCTAGroup
            primaryLabel="Book Free Consultation"
            primaryHref="/book-demo"
            secondaryLabel="Request Quote"
            secondaryHref="/request-quote"
          />
        </div>

        <div className="lg:col-span-5">
          <AnimatedCompanyGlobe />
        </div>
      </section>

      {/* Verified Metrics Grid */}
      <section className="my-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {companyStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group relative flex flex-col justify-between rounded-3xl border dark:border-cyan-500/25 dark:bg-slate-900/80 p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-cyan-500/15 dark:border-cyan-500/25 dark:bg-slate-900/80 border-slate-200 bg-white"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl dark:bg-cyan-500/15 text-cyan-400">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-6 font-display text-3xl font-extrabold dark:text-white dark:text-white text-slate-900">
                  {stat.value}
                </p>
                <h3 className="mt-1 font-display text-sm font-bold text-cyan-400 dark:text-cyan-400 text-cyan-700">
                  {stat.label}
                </h3>
                <p className="mt-2 text-xs leading-5 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                  {stat.subtext}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Company Mission & Vision Overview */}
      <section className="my-20">
        <div className="text-center max-w-3xl mx-auto">
          <CompanyEyebrow className="justify-center">OUR PURPOSE & VISION</CompanyEyebrow>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold dark:text-white dark:text-white text-slate-900">
            Driven by business impact, not software trends
          </h2>
          <p className="mt-4 text-base dark:text-slate-300 dark:text-slate-300 text-slate-600">
            We partner closely with business owners, administrators, sales teams, and operations managers so the final software feels natural and delivers daily value.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* Card 1: Our Mission */}
          <div className="rounded-3xl border dark:border-slate-800 dark:bg-slate-900/70 p-8 dark:border-slate-800 dark:bg-slate-900/70 border-slate-200 bg-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">Our Mission</h3>
            <p className="mt-3 text-sm leading-7 dark:text-slate-300 dark:text-slate-300 text-slate-600">
              To deliver practical, secure, and reliable software solutions that simplify operations, empower teams, and create measurable business impact.
            </p>
          </div>

          {/* Card 2: Our Vision */}
          <div className="rounded-3xl border dark:border-slate-800 dark:bg-slate-900/70 p-8 dark:border-slate-800 dark:bg-slate-900/70 border-slate-200 bg-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl dark:bg-cyan-500/15 text-cyan-400">
              <Globe className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">Our Vision</h3>
            <p className="mt-3 text-sm leading-7 dark:text-slate-300 dark:text-slate-300 text-slate-600">
              To become a trusted technology partner known for building solutions that are easy to use, scalable, and built to last.
            </p>
          </div>

          {/* Card 3: Trusted Delivery */}
          <div className="rounded-3xl border dark:border-slate-800 dark:bg-slate-900/70 p-8 dark:border-slate-800 dark:bg-slate-900/70 border-slate-200 bg-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">Trusted Delivery</h3>
            <p className="mt-3 text-sm leading-7 dark:text-slate-300 dark:text-slate-300 text-slate-600">
              We combine domain knowledge, disciplined engineering, and clear communication to deliver dependable business technology.
            </p>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="my-20 rounded-3xl border dark:border-slate-800/80 dark:bg-slate-900/40 p-8 sm:p-12 dark:border-slate-800 dark:bg-slate-900/40 border-slate-200 bg-slate-100">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <div>
            <CompanyEyebrow>DEVELOPMENT PHILOSOPHY</CompanyEyebrow>
            <h2 className="mt-2 font-display text-3xl font-bold dark:text-white dark:text-white text-slate-900">
              Built on discipline, not shortcuts
            </h2>
          </div>
          <ButtonLink href="/company/why-choose-us" variant="secondary" className="mt-4 md:mt-0">
            Why Choose Us
          </ButtonLink>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border dark:border-slate-800 dark:bg-slate-900/80 p-6 shadow-md dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white">
                <Icon className="h-7 w-7 text-cyan-400" />
                <h3 className="mt-4 font-display text-lg font-bold dark:text-white dark:text-white text-slate-900">{item.title}</h3>
                <p className="mt-3 text-xs leading-6 dark:text-slate-300 dark:text-slate-300 text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="my-16 text-center rounded-3xl border dark:border-cyan-500/30 bg-gradient-to-r from-blue-950/80 dark:via-slate-900/90 to-cyan-950/80 p-10 sm:p-14 shadow-2xl">
        <h2 className="font-display text-3xl sm:text-4xl font-bold dark:text-white">Ready to transform your business operations?</h2>
        <p className="mt-3 text-base dark:text-slate-300 max-w-xl mx-auto">
          Share your requirements and get a practical software consultation tailored for your organization.
        </p>
        <div className="mt-8 flex justify-center">
          <CompanyCTAGroup primaryLabel="Book Free Consultation" primaryHref="/book-demo" secondaryLabel="Explore Our Services" secondaryHref="/services" />
        </div>
      </section>
    </CompanyPageShell>
  );
}

import type { Metadata } from "next";
import { CheckCircle2, Headset, Lock, Workflow, Zap } from "lucide-react";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { AnimatedNavjyotiOrbit } from "@/components/company/AnimatedNavjyotiOrbit";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Why Choose AIITZone",
  description:
    "Discover what differentiates AIITZone: custom builds, secure architecture, seamless integrations, full IP ownership and SLA technical support.",
  path: "/company/why-choose-us",
});

const mainPillars = [
  {
    icon: Zap,
    title: "Built for Business Impact",
    description:
      "We design software around measurable operational goals such as reduced manual work, stronger reporting, faster service, and improved customer experience.",
  },
  {
    icon: Workflow,
    title: "End-to-End Expertise",
    description:
      "From discovery and design to development, deployment, and support, we manage websites, ERP, CRM, HRMS, mobile applications, and automation under one coordinated process.",
  },
  {
    icon: Lock,
    title: "Secure, Reliable and Scalable",
    description:
      "We follow disciplined engineering practices to create maintainable, high-performance systems that can grow with your organisation.",
  },
  {
    icon: Headset,
    title: "Support That Stays With You",
    description:
      "Our responsibility does not end at launch. We provide updates, optimisation, training, and ongoing SLA technical support.",
  },
];

const disciplineChecklist = [
  {
    title: "Clear Requirements",
    description: "Scope and deliverables are defined upfront with zero hidden assumptions.",
  },
  {
    title: "Smart Architecture",
    description: "Modular code structures, clean databases, and secure API boundaries.",
  },
  {
    title: "Quality and Testing",
    description: "Rigorous manual and automated QA passes before production release.",
  },
  {
    title: "On-Time Delivery",
    description: "Disciplined milestone tracking and weekly progress updates.",
  },
  {
    title: "Post-Launch Support",
    description: "Dedicated assistance, SLA response times, and ongoing enhancements.",
  },
];

export default function WhyChooseUsPage() {
  return (
    <CompanyPageShell gradientVariant="top-right">
      {/* Hero Section */}
      <section className="grid gap-12 lg:grid-cols-12 lg:items-center pt-4 pb-12">
        <div className="lg:col-span-7">
          <CompanyEyebrow>WHY CHOOSE NAVJYOTI</CompanyEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight dark:text-white dark:text-white text-slate-900 sm:text-5xl lg:text-6xl text-balance">
            Practical software. <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Proven impact.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-8 dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl">
            We combine software engineering, operational understanding, and disciplined delivery to create secure, scalable solutions that solve real business problems.
          </p>
          <CompanyCTAGroup
            primaryLabel="Book Free Consultation"
            primaryHref="/book-demo"
            secondaryLabel="Request Quote"
            secondaryHref="/request-quote"
          />
        </div>

        <div className="lg:col-span-5">
          <AnimatedNavjyotiOrbit />
        </div>
      </section>

      {/* Main Differentiator Pillars */}
      <section className="my-16">
        <div className="text-center max-w-3xl mx-auto">
          <CompanyEyebrow className="justify-center">OUR DIFFERENTIATION</CompanyEyebrow>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold dark:text-white dark:text-white text-slate-900">
            What sets AIITZone apart
          </h2>
          <p className="mt-4 text-base dark:text-slate-300 dark:text-slate-300 text-slate-600">
            Four core commitments that define our engineering and client partnership approach.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {mainPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group relative flex flex-col justify-between rounded-3xl border dark:border-slate-800 dark:bg-slate-900/80 p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:dark:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl dark:bg-cyan-500/15 text-cyan-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Built on Discipline Section */}
      <section className="my-20 rounded-3xl border dark:border-cyan-500/30 dark:bg-slate-900/70 p-8 sm:p-12 shadow-2xl backdrop-blur-md dark:border-cyan-500/30 dark:bg-slate-900/70 border-slate-200 bg-white">
        <div className="max-w-3xl">
          <CompanyEyebrow>OUR STANDARD</CompanyEyebrow>
          <h2 className="mt-2 font-display text-3xl font-bold dark:text-white dark:text-white text-slate-900">
            Built on discipline, not shortcuts
          </h2>
          <p className="mt-3 text-base dark:text-slate-300 dark:text-slate-300 text-slate-600">
            Every project follows a transparent methodology designed to guarantee quality, security, and long-term maintainability.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {disciplineChecklist.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 rounded-2xl border dark:border-slate-800 dark:bg-slate-950/60 p-5 dark:border-slate-800 dark:bg-slate-950/60 border-slate-200 bg-slate-50"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
              <div>
                <h4 className="font-display text-sm font-bold dark:text-white dark:text-white text-slate-900">{item.title}</h4>
                <p className="mt-1 text-xs dark:text-slate-300 dark:text-slate-300 text-slate-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </CompanyPageShell>
  );
}

import type { Metadata } from "next";
import { Cpu, Lock, ShieldCheck } from "lucide-react";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { CompanyStackGrid } from "@/components/company/CompanyStackGrid";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Technology Stack",
  description:
    "Explore the modern frontend, backend, database, mobile, cloud, AI and security technologies powering AIITZone projects.",
  path: "/company/technology-stack",
});

const architecturePrinciples = [
  {
    icon: Lock,
    title: "Security by Design",
    description: "Encrypted data in transit and at rest, OAuth2/JWT authentication, and strict input sanitization.",
  },
  {
    icon: Cpu,
    title: "High Performance",
    description: "Server-side rendering, intelligent edge caching, and optimized database query execution.",
  },
  {
    icon: ShieldCheck,
    title: "Scalable Architecture",
    description: "Modular component systems and microservices capable of scaling as your organization grows.",
  },
];

export default function TechnologyStackPage() {
  return (
    <CompanyPageShell gradientVariant="top-right">
      {/* Hero Section */}
      <section className="text-center pt-4 pb-12 max-w-4xl mx-auto">
        <CompanyEyebrow className="justify-center">TECHNOLOGY STACK</CompanyEyebrow>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight dark:text-white dark:text-white text-slate-900 sm:text-5xl lg:text-6xl text-balance">
          Modern technology chosen for <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">real business needs</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-8 text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl mx-auto">
          We select technologies based on security, scalability, maintainability, performance, and integration requirements—not trends alone.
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

      {/* Interactive Tech Stack Grid */}
      <section className="my-16">
        <CompanyStackGrid />
      </section>

      {/* Architecture & Security Principles */}
      <section className="my-20 rounded-3xl border dark:border-cyan-500/30 bg-slate-900/60 p-8 sm:p-12 backdrop-blur-md dark:border-cyan-500/30 dark:bg-slate-900/60 border-slate-200 bg-slate-100">
        <div className="max-w-2xl">
          <CompanyEyebrow>ARCHITECTURE & SECURITY</CompanyEyebrow>
          <h2 className="mt-2 font-display text-3xl font-bold dark:text-white dark:text-white text-slate-900">
            Engineered for reliability
          </h2>
          <p className="mt-3 text-sm text-slate-300 dark:text-slate-300 text-slate-600">
            Our technical foundation guarantees high uptime, data protection, and enterprise stability.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {architecturePrinciples.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border dark:border-slate-800 bg-slate-900/80 p-6 shadow-md dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold dark:text-white dark:text-white text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-300 dark:text-slate-300 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </CompanyPageShell>
  );
}

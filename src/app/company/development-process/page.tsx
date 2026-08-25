import type { Metadata } from "next";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { CompanyProcessTimeline } from "@/components/company/CompanyProcessTimeline";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Our Development Process",
  description:
    "Explore AIITZone's transparent 8-stage software development process from requirements gathering to testing, deployment, and post-launch maintenance.",
  path: "/company/development-process",
});

export default function DevelopmentProcessPage() {
  return (
    <CompanyPageShell gradientVariant="subtle">
      {/* Hero Section */}
      <section className="text-center pt-4 pb-12 max-w-4xl mx-auto">
        <CompanyEyebrow className="justify-center">OUR DEVELOPMENT PROCESS</CompanyEyebrow>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight dark:text-white dark:text-white text-slate-900 sm:text-5xl lg:text-6xl text-balance">
          From idea to <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">measurable impact</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-8 dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl mx-auto">
          A transparent, step-by-step delivery process designed to improve clarity, quality, efficiency, and project outcomes across every build.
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

      {/* Interactive Process Timeline */}
      <section className="my-16">
        <CompanyProcessTimeline />
      </section>
    </CompanyPageShell>
  );
}

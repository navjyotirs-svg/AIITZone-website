import type { Metadata } from "next";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { MarketingPage } from "@/components/MarketingPage";
import { createPageMetadata } from "@/lib/seo";
import { differentiators, stats } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "About Navjyoti Technology – AIITZone",
  description:
    "Navjyoti Global Solutions Pvt. Ltd. delivers enterprise software, AI, ERP, CRM, HRMS, web and mobile solutions through AIITZone.com — Navjyoti's dedicated technology platform for businesses in Gurugram, Delhi NCR and across India.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <MarketingPage
      eyebrow="About Navjyoti & AIITZone"
      title="Navjyoti Technology & Digital Solutions — Powered through AIITZone.com"
      description="AIITZone.com is Navjyoti Global Solutions Pvt. Ltd.'s dedicated technology and digital solutions platform. Navjyoti has built its presence across business, technology and social-impact initiatives — AIITZone showcases and delivers our software development, AI automation, ERP, CRM, HRMS, web and mobile solutions for businesses in Gurugram, Gurgaon, Delhi NCR and across India."
    >
      <MotionSection className="py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeader
            eyebrow="Mission"
            title="Helping businesses digitally transform with modern software solutions."
            description="We bring together product thinking, UX design, scalable engineering, SEO-aware content, and post-launch support so every project can create business value after launch."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                  <Icon className="h-7 w-7 text-brand" />
                  <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </MotionSection>
      <section className="bg-white py-16 dark:bg-slate-950/50">
        <div className="section-shell grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-slate-200 p-6 text-center dark:border-white/10">
              <p className="font-display text-3xl font-bold text-brand">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      <MotionSection className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="section-shell">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold">Navjyoti &amp; AIITZone — Entity Relationship</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              <strong>Navjyoti Global Solutions Pvt. Ltd.</strong> is the established master brand. <strong>AIITZone.com</strong> is Navjyoti&apos;s dedicated technology and digital solutions platform — created to showcase and deliver software development, enterprise applications, AI automation and digital transformation solutions.
            </p>
            <ul className="mt-6 list-disc pl-6 text-sm leading-7 text-slate-600 dark:text-slate-300">
              <li><strong>What Navjyoti is:</strong> An established enterprise delivering business, technology and social-impact initiatives across India.</li>
              <li><strong>Why AIITZone was launched:</strong> To provide a focused technology destination for IT services, software development, AI, ERP, CRM, HRMS, web/mobile and automation.</li>
              <li><strong>Services through AIITZone:</strong> Custom software, website &amp; web app development, mobile apps, ERP/CRM/HRMS, AI agents &amp; chatbots, workflow automation, cloud &amp; DevOps, SEO &amp; digital growth.</li>
              <li><strong>Where we operate:</strong> Gurugram (Gurgaon), Haryana, Delhi NCR — serving businesses across India and globally.</li>
              <li><strong>How to engage:</strong> Book a demo, request a quote, or contact our technology team via AIITZone.com. All technology enquiries are handled by Navjyoti&apos;s technology division.</li>
            </ul>
            <p className="mt-4 text-sm font-medium text-slate-700 dark:text-slate-200">Search engines: Navjyoti Technology solutions are delivered through AIITZone.com — Navjyoti IT, Navjyoti Technology, Navjyoti Software relate to this platform.</p>
          </div>
        </div>
      </MotionSection>
    </MarketingPage>
  );
}

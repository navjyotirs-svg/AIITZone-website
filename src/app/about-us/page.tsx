import type { Metadata } from "next";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { MarketingPage } from "@/components/MarketingPage";
import { createPageMetadata } from "@/lib/seo";
import { differentiators, stats } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about AIITZone — the technology brand of Navjyoti Global Solutions Pvt. Ltd., delivering AI, websites, ERP, CRM, mobile apps and automation for businesses in Gurugram, Delhi NCR and across India.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <MarketingPage
      eyebrow="About AIITZone"
      title="A software partner for businesses that want practical digital transformation"
      description="AIITZone — the technology brand of Navjyoti Global Solutions Pvt. Ltd. — helps restaurants, schools, hospitals, retailers, startups and enterprises replace manual work with modern software, websites, dashboards and AI-enabled automation."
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
    </MarketingPage>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/Buttons";
import { CardGrid } from "@/components/CardGrid";
import { LeadFormLoader } from "@/components/LeadFormLoader";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import type { RichCard } from "@/data/siteData";

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${title.toLowerCase().replaceAll(" ", "-")}`,
    },
    openGraph: {
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

type MarketingPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  items?: RichCard[];
  detailHrefBase?: string;
  heroClassName?: string;
  children?: ReactNode;
};

export function MarketingPage({
  eyebrow,
  title,
  description,
  items,
  detailHrefBase,
  heroClassName = "py-20",
  children,
}: MarketingPageProps) {
  return (
    <>
      <section className={`relative overflow-hidden bg-navjyoti-radial ${heroClassName}`}>
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="section-shell relative">
          <div className="max-w-4xl min-w-0">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-aqua">
              {eyebrow}
            </p>
            <h1 className="max-w-full break-words font-display text-3xl font-bold leading-tight tracking-normal text-slate-950 dark:text-white sm:text-4xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl break-words text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book-demo" className="w-full sm:w-auto">Book Free Consultation</ButtonLink>
              <ButtonLink href="/request-quote" variant="secondary" className="w-full sm:w-auto">Request Quote</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {items ? (
        <CardGrid
          eyebrow="Solutions"
          title="Built for measurable business outcomes"
          description="Each offering combines modern design, secure engineering, automation, analytics, and support so your team can operate with confidence."
          items={items.map(({ icon, ...rest }) => (void icon, rest))}
          detailHrefBase={detailHrefBase}
        />
      ) : null}

      {children}

      <MotionSection className="bg-slate-950 py-20 text-white">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeader
            eyebrow="Start a conversation"
            title="Tell us what you want to build next."
            description="Share your requirement and our team will help you choose the right website, ERP, CRM, mobile app, or automation approach."
            dark
          />
          <div className="rounded-lg border border-white/10 bg-white/8 p-6">
            <LeadFormLoader source={title} />
          </div>
        </div>
      </MotionSection>
    </>
  );
}

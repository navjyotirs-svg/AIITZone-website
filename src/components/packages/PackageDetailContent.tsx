"use client";

import { ArrowRight } from "lucide-react";
import { PackageHero } from "@/components/packages/PackageHero";
import {
  PackageDetailSection,
  PackageSectionHeader,
} from "@/components/packages/packageSections";
import { ButtonLink } from "@/components/Buttons";
import { OptimizedLink } from "@/components/OptimizedLink";
import { BusinessPackageCard } from "@/components/packages/BusinessPackageCard";
import { PurchaseButton } from "@/components/ui/PurchaseButton";
import { PackageComparison } from "@/components/packages/PackageComparison";
import {
  BUSINESS_PACKAGES,
  PACKAGE_DETAILS,
  getBusinessPackageById,
  type DetailSection,
} from "@/data/businessPackages";

type PackageDetailContentProps = {
  slug: string;
};

export function PackageDetailContent({ slug }: PackageDetailContentProps) {
  const pkg = BUSINESS_PACKAGES.find((item) => item.slug === slug);
  const detail = PACKAGE_DETAILS[slug];

  if (!pkg || !detail) return null;

  const related = detail.relatedIds
    .map((id) => getBusinessPackageById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  const isDarkAlt = (index: number) => index % 2 === 1;

  // Pre-process sections to insert the comparison matrix in the right spot
  const sectionsWithCompare: Array<DetailSection | { type: "comparison" }> = [];
  detail.sections.forEach((section) => {
    sectionsWithCompare.push(section);
    if (
      section.type === "whoFor" || 
      (slug === "complete-digital-business-package" && section.type === "purchase")
    ) {
      sectionsWithCompare.push({ type: "comparison" });
    }
  });

  return (
    <main className="min-w-0">
      <PackageHero pkg={pkg} eyebrow={pkg.badge} description={pkg.description} />

      {sectionsWithCompare.map((section, index) => {
        if (section.type === "comparison") {
          return (
            <section key={`comparison-${index}`} className={isDarkAlt(index) ? "bg-white py-16 sm:py-20 dark:bg-slate-950/50" : "py-16 sm:py-20"}>
              <div className="section-shell">
                <div className="mb-10 text-left">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
                    PACKAGE COMPARISON
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    Compare Packages
                  </h2>
                </div>
                <PackageComparison />
              </div>
            </section>
          );
        }

        return (
          <div
            key={`${section.type}-${index}`}
            className={isDarkAlt(index) ? "bg-white py-16 sm:py-20 dark:bg-slate-950/50" : "py-16 sm:py-20"}
          >
            <PackageDetailSection section={section} />
          </div>
        );
      })}

      {/* Related packages */}
      {related.length > 0 ? (
        <section className="py-16 sm:py-20">
          <div className="section-shell">
            <div className="mb-10">
              <PackageSectionHeader
                eyebrow="Related Packages"
                heading="Compare other business packages"
                description="Every package shares the same configurable foundation — start small and scale up as your business grows."
              />
            </div>
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <BusinessPackageCard key={item.id} pkg={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Contextual internal links to related services */}
      {detail.relatedLinks && detail.relatedLinks.length > 0 ? (
        <section className="py-10">
          <div className="section-shell flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Related:
            </span>
            {detail.relatedLinks.map((link) => (
              <OptimizedLink
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
              >
                {link.label}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </OptimizedLink>
            ))}
          </div>
        </section>
      ) : null}

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-navjyoti-radial py-20">
        <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
        <div className="section-shell relative">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-aqua">
              {detail.finalCta.eyebrow}
            </p>
            <h2 className="break-words font-display text-2xl font-bold leading-tight tracking-normal text-slate-950 dark:text-white sm:text-3xl md:text-5xl">
              {detail.finalCta.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
              {detail.finalCta.description}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {pkg.price.type === "fixed" ? (
                <>
                  <PurchaseButton 
                    href={detail.finalCta.primaryHref} 
                    label={detail.finalCta.primaryCta}
                    className="w-full sm:w-auto" 
                  />
                  <ButtonLink href={detail.finalCta.secondaryHref} variant="secondary" className="w-full sm:w-auto">
                    {detail.finalCta.secondaryCta}
                  </ButtonLink>
                </>
              ) : (
                <>
                  <ButtonLink href={detail.finalCta.primaryHref} className="w-full sm:w-auto">
                    {detail.finalCta.primaryCta}
                  </ButtonLink>
                  <ButtonLink href={detail.finalCta.secondaryHref} variant="secondary" className="w-full sm:w-auto">
                    {detail.finalCta.secondaryCta}
                  </ButtonLink>
                </>
              )}
            </div>
            <OptimizedLink
              href="/solutions"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              View all solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </OptimizedLink>
          </div>
        </div>
      </section>
    </main>
  );
}
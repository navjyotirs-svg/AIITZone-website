"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PurchaseButton } from "@/components/ui/PurchaseButton";
import type { DetailSection } from "@/data/businessPackages";
import {
  createPackageConfiguration,
  parsePackageConfig,
  serializePackageConfig,
  type PackageConfiguration,
} from "@/lib/packageConfig";
import { CHECKOUT_ALIAS_TO_CANONICAL } from "@/lib/checkoutProductResolver";

type PackagePurchaseSectionProps = {
  section: Extract<DetailSection, { type: "purchase" }>;
};

/**
 * Payment-ready purchase block. The payment gateway is NOT connected yet, so
 * "Continue to Purchase" only creates a server-side order draft via
 * /api/packages/orders. The final charge happens after our team confirms the
 * quote — never an insecure frontend-only price.
 */
export function PackagePurchaseSection({ section }: PackagePurchaseSectionProps) {
  const [config, setConfig] = useState<PackageConfiguration>(() =>
    createPackageConfiguration({ packageId: section.packageId }),
  );

  // Read a serialised configuration from the URL after mount to avoid a
  // hydration mismatch between the SSR default and the client query param.
  useEffect(() => {
    const fromUrl = parsePackageConfig(new URLSearchParams(window.location.search).get("config"));
    if (fromUrl) setConfig(fromUrl);
  }, []);

  const configParam = serializePackageConfig(config);
  const canonicalPid = CHECKOUT_ALIAS_TO_CANONICAL[section.packageId] ?? section.packageId;
  const checkoutUrl = `/checkout?product=${canonicalPid}&config=${configParam}`;

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] shadow-[var(--shadow-sm)]">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
            Package Summary
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            {section.baseLabel}
          </h3>
          <p className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
            {section.priceMin === section.priceMax ? section.priceMin : `${section.priceMin} – ${section.priceMax}`}
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{section.note}</p>

          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Included in base
          </p>
          <ul className="mt-2 grid gap-1.5 p-0 sm:grid-cols-2">
            {section.inclusions.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-primary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Optional add-ons
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {section.options.map((option) => (
              <span
                key={option}
                className="rounded-lg border border-dashed border-cyan-400/40 bg-cyan-50 px-2.5 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-500/10 dark:text-cyan-300"
              >
                {option}
              </span>
            ))}
          </div>

          {section.paymentNotice ? (
            <p className="mt-5 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-50/60 p-3 text-xs leading-relaxed text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {section.paymentNotice}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col justify-center gap-3 rounded-2xl bg-[var(--surface-blue)]/50 p-6">
          <PurchaseButton 
            href={checkoutUrl}
            label={section.primaryCta}
            className="w-full"
          />
          <OptimizedLink
            href={section.secondaryHref}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-primary)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
          >
            {section.secondaryCta}
          </OptimizedLink>
        </div>
      </div>
    </div>
  );
}
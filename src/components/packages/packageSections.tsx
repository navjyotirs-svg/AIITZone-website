"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, CircleDashed, ShieldCheck } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PackagePurchaseSection } from "@/components/packages/PackagePurchaseSection";
import type { DetailSection } from "@/data/businessPackages";
import {
  createPackageConfiguration,
  formatPackageConfiguration,
  serializePackageConfig,
} from "@/lib/packageConfig";

/* ------------------------- shared section header ------------------------- */

export function PackageSectionHeader({
  eyebrow,
  heading,
  description,
}: {
  eyebrow: string;
  heading: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
        {eyebrow}
      </p>
      <h2 className="break-words font-display text-2xl font-bold leading-tight tracking-normal text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
        {heading}
      </h2>
      <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </div>
  );
}

/* ------------------------------ module grid ------------------------------ */

function ModuleGrid({
  section,
}: {
  section: Extract<DetailSection, { type: "modules" }>;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {section.items.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/70 bg-cyan-50 text-cyan-700 dark:border-cyan-400/40 dark:bg-cyan-500/10 dark:text-cyan-300">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
              {item.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}

/* ----------------------------- checklist grid ---------------------------- */

function ChecklistGrid({
  section,
}: {
  section: Extract<DetailSection, { type: "checklist" }>;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {section.items.map((item) => (
        <div
          key={item}
          className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4 shadow-[var(--shadow-sm)]"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
          <span className="text-sm font-medium text-[var(--text-primary)]">{item}</span>
        </div>
      ))}
    </div>
  );
}

/* -------------------------- capability groups grid ------------------------ */

function CapabilityGroupsGrid({
  section,
}: {
  section: Extract<DetailSection, { type: "capabilityGroups" }>;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {section.groups.map((group, index) => (
        <article
          key={group.label}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]"
        >
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
            {group.label}
          </h3>
          <ul className="mt-4 grid gap-2 p-0">
            {group.items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

/* -------------------------------- who for -------------------------------- */

function WhoForGrid({
  section,
}: {
  section: Extract<DetailSection, { type: "whoFor" }>;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {section.items.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]"
          >
            <Icon className="h-7 w-7 text-[var(--accent-primary)]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
              {item.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------ process steps ---------------------------- */

function ProcessSteps({
  section,
}: {
  section: Extract<DetailSection, { type: "process" }>;
}) {
  return (
    <ol className="relative grid gap-6 border-l border-[var(--border-medium)] pl-6 lg:grid-cols-2">
      {section.steps.map((step, index) => (
        <li key={step.title} className="relative">
          <span
            className="absolute -left-[34px] flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-50 text-xs font-bold text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm leading-7 text-[var(--text-secondary)]">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

/* --------------------------- connected workflow -------------------------- */

function ConnectedWorkflow({
  section,
}: {
  section: Extract<DetailSection, { type: "workflow" }>;
}) {
  return (
    <div className="flex flex-col items-stretch gap-2 lg:items-center">
      {section.steps.map((step, index) => {
        const isLast = index === section.steps.length - 1;
        return (
          <div key={step} className="flex flex-col items-center gap-2 lg:flex-row">
            <div className="flex w-full items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-4 py-3 shadow-[var(--shadow-sm)] lg:w-auto">
              <span className="mr-2 text-xs font-bold text-[var(--accent-secondary)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold text-[var(--text-primary)]">{step}</span>
            </div>
            {!isLast ? (
              <span className="text-[var(--accent-primary)]" aria-hidden="true">
                ↓
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------- interactive module configurator ------------------ */

export function ModuleConfigurator({
  section,
}: {
  section: Extract<DetailSection, { type: "configurator" }>;
}) {
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [organisationSize, setOrganisationSize] = useState<string | null>(null);
  const [employeeCount, setEmployeeCount] = useState<string | null>(null);

  const toggle = (option: string) => {
    setSelected((prev) => ({ ...prev, [option]: !prev[option] }));
  };

  const selectedCount = Object.values(selected).filter(Boolean).length;
  const hasSelection = selectedCount > 0 || Boolean(organisationSize);

  const config = createPackageConfiguration({
    packageId: section.packageId,
    selectedModules: Object.entries(selected)
      .filter(([, value]) => value)
      .map(([key]) => key),
    organisationSize,
    employeeCount,
    customizationOptions:
      section.pricingMode === "range"
        ? Object.entries(selected)
            .filter(([, value]) => value)
            .map(([key]) => key)
        : [],
  });

  const configParam = serializePackageConfig(config);
  const separator = section.ctaHref.includes("?") ? "&" : "?";
  const ctaHref = `${section.ctaHref}${separator}config=${configParam}`;

  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] shadow-[var(--shadow-sm)]">
      <div className="border-b border-[var(--border-subtle)] bg-[var(--surface-blue)]/50 px-6 py-5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
          Package Configurator
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-brand-gradient px-3 py-1.5 text-xs font-bold text-white shadow-glow">
            {section.baseLabel}
          </span>
          {organisationSize ? (
            <span className="rounded-lg border border-cyan-400/40 bg-cyan-50 px-2.5 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300">
              {organisationSize} employees
            </span>
          ) : null}
          {selectedCount > 0 ? (
            <span className="flex flex-wrap items-center gap-1.5">
              {Object.entries(selected)
                .filter(([, value]) => value)
                .map(([key]) => (
                  <span
                    key={key}
                    className="rounded-lg border border-cyan-400/40 bg-cyan-50 px-2.5 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300"
                  >
                    + {key}
                  </span>
                ))}
            </span>
          ) : null}
        </div>
      </div>

      {section.organisationSizes ? (
        <div className="border-b border-[var(--border-subtle)] px-6 py-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Organisation Size
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Organisation size">
            {section.organisationSizes.map((size) => {
              const active = organisationSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setOrganisationSize((prev) => (prev === size ? null : size))}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400/60 dark:bg-cyan-500/15 dark:text-cyan-200"
                      : "border-[var(--border-subtle)] bg-[var(--surface-secondary)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
          {section.employeeCounts ? (
            <>
              <p className="mb-2 mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Employee Count
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Employee count">
                {section.employeeCounts.map((count) => {
                  const active = employeeCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setEmployeeCount((prev) => (prev === count ? null : count))}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400/60 dark:bg-cyan-500/15 dark:text-cyan-200"
                          : "border-[var(--border-subtle)] bg-[var(--surface-secondary)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {count}
                    </button>
                  );
                })}
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-3 p-6 sm:grid-cols-2">
        {section.options.map((option) => {
          const isSelected = Boolean(selected[option]);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggle(option)}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                isSelected
                  ? "border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400/60 dark:bg-cyan-500/15 dark:text-cyan-200"
                  : "border-[var(--border-subtle)] bg-[var(--surface-secondary)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              <span>{option}</span>
              {isSelected ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
              ) : (
                <CircleDashed className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Live configuration summary */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--surface-blue)]/40 px-6 py-5">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
          Your Configuration
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
            {section.baseLabel}
          </span>
          {organisationSize ? (
            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
              {organisationSize} employees
            </span>
          ) : null}
          {employeeCount ? (
            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
              {employeeCount} headcount
            </span>
          ) : null}
          {Object.entries(selected)
            .filter(([, value]) => value)
            .map(([key]) => (
              <span
                key={key}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
              >
                {key}
              </span>
            ))}
        </div>

        <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4 font-sans text-xs leading-5 text-[var(--text-secondary)]">
          {formatPackageConfiguration(config)}
        </pre>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {section.pricingMode === "range" ? (
              <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                {section.priceMin} – {section.priceMax}
              </p>
            ) : (
              <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                Custom quotation required
              </p>
            )}
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{section.note}</p>
            {!hasSelection ? (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Select your organisation size and modules to refine the quote.
              </p>
            ) : null}
          </div>
          <OptimizedLink
            href={ctaHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
          >
            {section.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </OptimizedLink>
        </div>
      </div>
    </div>
  );
}

/* --------------------------- optional modules grid ------------------------- */

function OptionalModulesGrid({
  section,
}: {
  section: Extract<DetailSection, { type: "optionalModules" }>;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {section.items.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-dashed border-cyan-400/40 bg-[var(--surface-primary)] p-5 shadow-[var(--shadow-sm)]"
          >
            <div className="flex items-start gap-3">
              <span
                className="mt-0.5 inline-flex items-center rounded-full border border-amber-500/40 bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
              >
                Optional
              </span>
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-[var(--text-primary)]">
              {item.label}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-[var(--text-muted)]">{section.note}</p>
    </div>
  );
}

/* ----------------------------- purchase section ---------------------------- */

function PurchaseSection({
  section,
}: {
  section: Extract<DetailSection, { type: "purchase" }>;
}) {
  return <PackagePurchaseSection section={section} />;
}

/* --------------------------- custom options grid -------------------------- */

function CustomOptionsGrid({
  section,
}: {
  section: Extract<DetailSection, { type: "customOptions" }>;
}) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {section.items.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]"
            >
              <Icon className="h-6 w-6 text-[var(--accent-primary)]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
      <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-blue)]/50 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm font-semibold text-[var(--text-secondary)]">{section.note}</p>
        <OptimizedLink
          href={section.ctaHref}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
        >
          {section.ctaLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </OptimizedLink>
      </div>
    </>
  );
}

/* ------------------------------- dispatcher ------------------------------ */

export function PackageSectionBody({ section }: { section: DetailSection }) {
  switch (section.type) {
    case "modules":
      return <ModuleGrid section={section} />;
    case "checklist":
      return <ChecklistGrid section={section} />;
    case "capabilityGroups":
      return <CapabilityGroupsGrid section={section} />;
    case "whoFor":
      return <WhoForGrid section={section} />;
    case "process":
      return <ProcessSteps section={section} />;
    case "workflow":
      return <ConnectedWorkflow section={section} />;
    case "configurator":
      return <ModuleConfigurator section={section} />;
    case "optionalModules":
      return <OptionalModulesGrid section={section} />;
    case "purchase":
      return <PurchaseSection section={section} />;
    case "customOptions":
      return <CustomOptionsGrid section={section} />;
    default:
      return null;
  }
}

/* --------------------------- section wrapper ------------------------------ */

export function PackageDetailSection({ section }: { section: DetailSection }) {
  const hasHeader =
    section.type === "modules" ||
    section.type === "checklist" ||
    section.type === "capabilityGroups" ||
    section.type === "whoFor" ||
    section.type === "process" ||
    section.type === "workflow" ||
    section.type === "optionalModules" ||
    section.type === "purchase";

  return (
    <section className="py-16 sm:py-20">
      <div className="section-shell">
        {hasHeader ? (
          <div className="mb-10">
            <PackageSectionHeader
              eyebrow={section.eyebrow}
              heading={section.heading}
              description={section.description}
            />
          </div>
        ) : null}
        <PackageSectionBody section={section} />
      </div>
    </section>
  );
}
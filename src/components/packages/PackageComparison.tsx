import {
  BUSINESS_PACKAGES,
  COMPARISON_VALUE_META,
  PACKAGE_COMPARISON_ROWS,
  type PackageComparisonValue,
} from "@/data/businessPackages";

const VALUE_SYMBOL_CLASS: Record<PackageComparisonValue, string> = {
  included: "text-emerald-600 dark:text-emerald-400",
  optional: "text-amber-600 dark:text-amber-400",
  "not-included": "text-slate-300 dark:text-slate-600",
  customizable: "text-cyan-600 dark:text-cyan-400",
};

/**
 * Compact package comparison matrix. Renders as a horizontally scrollable,
 * accessible table on small screens and a normal grid table on larger ones.
 * Each cell uses a symbol AND a text label (never an icon alone).
 */
export function PackageComparison() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] shadow-[var(--shadow-sm)]">
      <table className="w-full min-w-[760px] border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          Comparison of the HRMS, HRMS + Digital Gate Pass and Complete Digital Business Package
        </caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]"
            >
              Capability
            </th>
            {BUSINESS_PACKAGES.map((pkg) => (
              <th
                key={pkg.id}
                scope="col"
                className="border-l border-[var(--border-subtle)] px-3 py-4 text-center font-display text-sm font-bold leading-tight text-[var(--text-primary)]"
              >
                {pkg.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PACKAGE_COMPARISON_ROWS.map((row, index) => (
            <tr
              key={row.key}
              className={index % 2 === 1 ? "bg-[var(--surface-blue)]/50" : undefined}
            >
              <th
                scope="row"
                className="px-5 py-3 text-sm font-medium text-[var(--text-secondary)]"
              >
                {row.label}
              </th>
              {BUSINESS_PACKAGES.map((pkg) => {
                const value: PackageComparisonValue = pkg.comparison[row.key] ?? "not-included";
                const meta = COMPARISON_VALUE_META[value];
                return (
                  <td
                    key={pkg.id}
                    className="border-l border-[var(--border-subtle)] px-3 py-3 text-center"
                  >
                    <span className="inline-flex items-center justify-center gap-1.5 text-sm">
                      <span className={VALUE_SYMBOL_CLASS[value]} aria-hidden="true">
                        {meta.symbol}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {meta.label}
                      </span>
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
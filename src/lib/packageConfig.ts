import { getBusinessPackageById } from "@/data/businessPackages";

/**
 * Payment-ready package configuration model.
 *
 * This object is the single source of truth passed from a package
 * configurator/purchase flow into the (future) order + payment gateway
 * integration. It intentionally carries the full buyer configuration so the
 * final quoted price can be verified server-side before any payment is
 * captured — no insecure frontend-only pricing.
 *
 * The payment gateway is NOT connected yet. "Continue to Purchase" creates a
 * server-side order draft only; charging happens after a final quote is
 * confirmed by the team.
 */

export type PackageConfiguration = {
  packageId: string;
  packageName: string;
  basePackage: string;
  selectedModules: string[];
  organisationSize: string | null;
  employeeCount: string | null;
  customizationOptions: string[];
  indicativePrice: { min: string; max: string } | null;
  finalQuotedPrice: string | null;
  currency: "INR";
};

export type PackageConfigInput = {
  packageId: string;
  selectedModules?: string[];
  organisationSize?: string | null;
  employeeCount?: string | null;
  customizationOptions?: string[];
  finalQuotedPrice?: string | null;
};

export function createPackageConfiguration(input: PackageConfigInput): PackageConfiguration {
  const pkg = getBusinessPackageById(input.packageId);

  const base: PackageConfiguration = {
    packageId: input.packageId,
    packageName: pkg?.title ?? input.packageId,
    basePackage: pkg?.card.chips[0] ?? "",
    selectedModules: input.selectedModules ?? [],
    organisationSize: input.organisationSize ?? null,
    employeeCount: input.employeeCount ?? null,
    customizationOptions: input.customizationOptions ?? [],
    indicativePrice:
      pkg && pkg.price.type === "range" && pkg.price.min && pkg.price.max
        ? { min: pkg.price.min, max: pkg.price.max }
        : null,
    finalQuotedPrice: input.finalQuotedPrice ?? null,
    currency: "INR",
  };

  return base;
}

/** Human-readable multi-line summary used to prefill the request-quote form. */
export function formatPackageConfiguration(config: PackageConfiguration): string {
  const lines: string[] = [
    `Package: ${config.packageName}`,
    `Base: ${config.basePackage}`,
  ];

  if (config.organisationSize) lines.push(`Organisation size: ${config.organisationSize}`);
  if (config.employeeCount) lines.push(`Employee count: ${config.employeeCount}`);

  if (config.selectedModules.length > 0) {
    lines.push(`Modules: ${config.selectedModules.join(", ")}`);
  }
  if (config.customizationOptions.length > 0) {
    lines.push(`Customization: ${config.customizationOptions.join(", ")}`);
  }

  if (config.indicativePrice) {
    lines.push(`Indicative price: ${config.indicativePrice.min} – ${config.indicativePrice.max}`);
  } else {
    lines.push("Pricing: Custom quotation required");
  }

  if (config.finalQuotedPrice) {
    lines.push(`Final quoted price: ${config.finalQuotedPrice}`);
  }

  return lines.join("\n");
}

/** Serialise a configuration for a URL query param (?config=...). */
export function serializePackageConfig(config: PackageConfiguration): string {
  return encodeURIComponent(JSON.stringify(config));
}

/** Parse a configuration from a URL query param. Returns null on failure. */
export function parsePackageConfig(raw: string | null | undefined): PackageConfiguration | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as PackageConfiguration;
    if (!parsed || typeof parsed.packageId !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
}
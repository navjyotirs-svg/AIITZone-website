import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PackageDetailContent } from "@/components/packages/PackageDetailContent";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, siteUrl, brandLegal, companyContact } from "@/lib/seo";
import { BUSINESS_PACKAGES, PACKAGE_DETAILS, getBusinessPackageBySlug } from "@/data/businessPackages";

export function createPackageMetadata(slug: string): Metadata {
  const pkg = getBusinessPackageBySlug(slug);
  if (!pkg) {
    return { title: "Package Not Found" };
  }
  return createPageMetadata({
    title: pkg.seo.title,
    description: pkg.seo.description,
    path: pkg.seo.path,
  });
}

export function PackageDetailPage({ slug }: { slug: string }) {
  const pkg = getBusinessPackageBySlug(slug);
  const detail = PACKAGE_DETAILS[slug];

  if (!pkg || !detail) {
    notFound();
  }

  const canonicalPath = `/solutions/${slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pkg.title,
    serviceType: pkg.badge,
    description: pkg.description,
    url: `${siteUrl}${canonicalPath}`,
    provider: {
      "@type": "Organization",
      name: brandLegal,
      url: siteUrl,
      telephone: companyContact.phone,
    },
    areaServed: "India",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Solutions",
        item: `${siteUrl}/solutions`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: pkg.title,
        item: `${siteUrl}${canonicalPath}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <PackageDetailContent slug={slug} />
    </>
  );
}

export const ALL_PACKAGE_SLUGS = BUSINESS_PACKAGES.map((pkg) => pkg.slug);
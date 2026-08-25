import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailContent } from "@/components/services/ServiceDetailContent";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, siteUrl, brandLegal, companyContact, defaultOgImage } from "@/lib/seo";
import {
  getIndustryBySlug,
  resolveIndustrySlug,
  redirectIndustryAlias,
  allIndustryPageData,
} from "@/data/industries/industriesIndex";
import { allServicePageData } from "@/data/services/servicesIndex";
import "@/components/services/service-page.css";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return allIndustryPageData.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return {
      title: "Industry Not Found",
    };
  }

  return createPageMetadata({
    title: industry.title,
    description: industry.heroDescription,
    path: `/industries/${resolveIndustrySlug(slug)}`,
    ogImage: industry.heroImage ?? defaultOgImage,
  });
}

export default async function IndustryDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  redirectIndustryAlias(slug);
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relatedIndustries = allIndustryPageData
    .filter((i) => i.slug !== industry.slug)
    .slice(0, 3);

  const relatedServices = allServicePageData
    .filter((s) => industry.relatedServiceSlugs.includes(s.slug))
    .slice(0, 3);

  const canonicalPath = `/industries/${resolveIndustrySlug(slug)}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: industry.title,
    serviceType: industry.eyebrow,
    description: industry.heroDescription,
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
        name: "Industries",
        item: `${siteUrl}/industries`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: industry.title,
        item: `${siteUrl}${canonicalPath}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ServiceDetailContent
        data={industry}
        related={relatedIndustries.length > 0 ? relatedIndustries : relatedServices}
        breadcrumbParent={{ label: "Industries", href: "/industries" }}
        overviewEyebrow="Industry Overview"
        capabilitiesHeading="Digital Solutions for This Industry"
        capabilitiesDescription="Modules, workflows, and integrations tailored to the operational realities of this industry."
        benefitsHeading="Business Benefits for This Industry"
        benefitsDescription="Tangible outcomes from the moment the platform goes live — smoother daily operations and measurable control for leadership."
        ctaEyebrow="Plan your industry transformation"
        ctaTitle={`Ready to streamline ${industry.eyebrow.toLowerCase()} operations with software?`}
        ctaDescription="Discuss your requirements with our team, request an industry-specific demo, or get a scope estimate."
        relatedTitle="Explore Related Industries"
        relatedHrefBase="/industries"
        relatedLinkLabel="Explore industry"
      />
    </>
  );
}
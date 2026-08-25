import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailContent } from "@/components/services/ServiceDetailContent";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, siteUrl, brandLegal, companyContact } from "@/lib/seo";
import {
  allSolutionPageData,
  getSolutionBySlug,
} from "@/data/solutions/solutionsIndex";
import "@/components/services/service-page.css";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return allSolutionPageData.map((solution) => ({
    slug: solution.slug,
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return {
      title: "Solution Not Found",
    };
  }

  return createPageMetadata({
    title: solution.title,
    description: solution.heroDescription,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  const related = allSolutionPageData
    .filter((item) => solution.relatedServiceSlugs.includes(item.slug))
    .slice(0, 3);

  const canonicalPath = `/solutions/${slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    serviceType: solution.eyebrow,
    description: solution.heroDescription,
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
        name: solution.title,
        item: `${siteUrl}${canonicalPath}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ServiceDetailContent
        data={solution}
        related={related}
        breadcrumbParent={{ label: "Solutions", href: "/solutions" }}
        ctaParam="solution"
        overviewEyebrow="Solution Overview"
        capabilitiesHeading="Platform Modules &amp; Scope"
        capabilitiesDescription="Everything included in the platform — from core modules and role-based access to reporting, integrations, and support."
        benefitsHeading="Measurable Platform Benefits"
        benefitsDescription="What the business gains once the platform is live — faster operations, fewer errors, and a clearer view of performance."
        ctaEyebrow="Book a solution demo"
        ctaTitle="See the platform flow before you decide"
        ctaDescription="Book a live walkthrough of the relevant modules, discuss customization, and review the implementation path."
        relatedTitle="Explore More Solutions"
        relatedHrefBase="/solutions"
        relatedLinkLabel="Explore solution"
      />
    </>
  );
}
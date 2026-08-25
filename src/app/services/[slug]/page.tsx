import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailContent } from "@/components/services/ServiceDetailContent";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, siteUrl, brandLegal, companyContact } from "@/lib/seo";
import {
  getServiceBySlug,
  resolveServiceSlug,
  redirectServiceAlias,
  allServicePageData,
} from "@/data/services/servicesIndex";
import { SeoContent } from "@/components/digital-growth/SeoContent";
import { MarketingContent } from "@/components/digital-growth/MarketingContent";
import { BrandingContent } from "@/components/digital-growth/BrandingContent";
import "@/components/services/service-page.css";

type Params = Promise<{ slug: string }>;

const DIGITAL_GROWTH_META: Record<string, { title: string; description: string; path: string }> = {
  "seo-optimization": {
    title: "SEO Optimization — Rank Your Business Globally",
    description:
      "AIITZone improves your presence across Google and AI-powered search through technical SEO, content strategy, authority building and local/global optimization. Get a free SEO audit scoped to your website size, competition and target locations.",
    path: "/services/seo-optimization",
  },
  "digital-marketing": {
    title: "Digital Marketing — Generate Leads. Build Visibility. Grow Faster.",
    description:
      "AIITZone reaches the right audience through performance-focused campaigns for Google Ads, Meta Ads, social, lead generation and remarketing — designed to generate qualified leads and measurable growth.",
    path: "/services/digital-marketing",
  },
  "branding-digital-presence": {
    title: "Branding & Online Presence — Build a Brand Customers Remember",
    description:
      "AIITZone creates a consistent, professional identity across website, social platforms, Google Business and customer touchpoints. Brand identity, digital presence and content direction that builds recognition and trust.",
    path: "/services/branding-digital-presence",
  },
};

export async function generateStaticParams() {
  return allServicePageData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const override = DIGITAL_GROWTH_META[slug];
  if (override) {
    return createPageMetadata({
      title: override.title,
      description: override.description,
      path: override.path,
      ogImage:
        slug === "seo-optimization"
          ? "/images/seo-services-premium.webp"
          : slug === "digital-marketing"
            ? "/images/digital-marketing-premium.webp"
            : "/images/ui-ux-design-premium.webp",
    });
  }
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return createPageMetadata({
    title: service.title,
    description: service.heroDescription,
    path: `/services/${resolveServiceSlug(slug)}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  redirectServiceAlias(slug);

  // Premium bespoke pages for Digital Growth Services — visually distinct, conversion-focused
  if (slug === "seo-optimization") {
    const url = `${siteUrl}/services/seo-optimization`;
    return (
      <>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "SEO Optimization",
            serviceType: "SEARCH GROWTH",
            description: DIGITAL_GROWTH_META["seo-optimization"].description,
            url,
            provider: { "@type": "Organization", name: brandLegal, url: siteUrl, telephone: companyContact.phone },
            areaServed: "India",
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
              { "@type": "ListItem", position: 3, name: "SEO Optimization", item: url },
            ],
          }}
        />
        <SeoContent />
      </>
    );
  }
  if (slug === "digital-marketing") {
    const url = `${siteUrl}/services/digital-marketing`;
    return (
      <>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Digital Marketing",
            serviceType: "GROWTH MARKETING",
            description: DIGITAL_GROWTH_META["digital-marketing"].description,
            url,
            provider: { "@type": "Organization", name: brandLegal, url: siteUrl, telephone: companyContact.phone },
            areaServed: "India",
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
              { "@type": "ListItem", position: 3, name: "Digital Marketing", item: url },
            ],
          }}
        />
        <MarketingContent />
      </>
    );
  }
  if (slug === "branding-digital-presence") {
    const url = `${siteUrl}/services/branding-digital-presence`;
    return (
      <>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Branding & Online Presence",
            serviceType: "BRAND GROWTH",
            description: DIGITAL_GROWTH_META["branding-digital-presence"].description,
            url,
            provider: { "@type": "Organization", name: brandLegal, url: siteUrl, telephone: companyContact.phone },
            areaServed: "India",
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
              { "@type": "ListItem", position: 3, name: "Branding & Online Presence", item: url },
            ],
          }}
        />
        <BrandingContent />
      </>
    );
  }

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = allServicePageData
    .filter((s) => service.relatedServiceSlugs.includes(s.slug))
    .slice(0, 3);

  const canonicalPath = `/services/${resolveServiceSlug(slug)}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.eyebrow,
    description: service.heroDescription,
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
        name: "Services",
        item: `${siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${siteUrl}${canonicalPath}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ServiceDetailContent
        data={service}
        related={relatedServices}
        ctaDescription={`Discuss ${service.eyebrow.toLowerCase()} with our engineering team, request a scope estimate, or book a live product demonstration.`}
      />
    </>
  );
}
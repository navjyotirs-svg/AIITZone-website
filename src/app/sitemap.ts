export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { allServicePageData } from "@/data/services/servicesIndex";
import { allSolutionPageData } from "@/data/solutions/solutionsIndex";
import { allIndustryPageData } from "@/data/industries/industriesIndex";
import { blogPosts } from "@/data/blog/posts";
import { documentationArticles } from "@/data/documentation";
import { BUSINESS_PACKAGES } from "@/data/businessPackages";
import { siteUrl } from "@/lib/seo";

const staticRoutes: string[] = [
  "",
  "about-us",
  "blog",
  "book-demo",
  "case-studies",
  "company",
  "company/about",
  "company/careers",
  "company/development-process",
  "company/mission-vision-values",
  "company/team",
  "company/technology-stack",
  "company/why-choose-us",
  "contact-us",
  "industries",
  "portfolio",
  "pricing",
  "privacy-policy",
  "products",
  "request-quote",
  "resources",
  "resources/case-studies",
  "resources/documentation",
  "resources/faqs",
  "resources/pricing",
  "resources/support",
  "services",
  "solutions",
  "terms-conditions",
  "testimonials",
];

// Static service and solution landing pages (hub categories). These are
// dedicated page.tsx routes and are indexable.
const serviceLandingRoutes: string[] = [
  "/services/ai-automation",
  "/services/business-software-erp",
  "/services/cloud-growth-support",
  "/services/ecommerce-solutions",
  "/services/hospitality-software",
  "/services/web-digital-experience",
];

const solutionLandingRoutes: string[] = [
  "/solutions/ai-business-assistants",
  "/solutions/education-erp",
  "/solutions/enterprise-operations",
  "/solutions/healthcare-management",
  "/solutions/hotel-management",
  "/solutions/restaurant-management",
];

function withTrailingSlash(url: string): string {
  if (url === siteUrl) return `${siteUrl}/`;
  return url.endsWith("/") ? url : `${url}/`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route === "" ? `${siteUrl}/` : withTrailingSlash(`${siteUrl}/${route}`),
    lastModified: today,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceLandingEntries: MetadataRoute.Sitemap = serviceLandingRoutes.map(
    (route) => ({
      url: withTrailingSlash(`${siteUrl}${route}`),
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const solutionLandingEntries: MetadataRoute.Sitemap = solutionLandingRoutes.map(
    (route) => ({
      url: withTrailingSlash(`${siteUrl}${route}`),
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const packageEntries: MetadataRoute.Sitemap = BUSINESS_PACKAGES.map((pkg) => ({
    url: withTrailingSlash(`${siteUrl}${pkg.route}`),
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = allServicePageData.map((service) => ({
    url: withTrailingSlash(`${siteUrl}/services/${service.slug}`),
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const solutionEntries: MetadataRoute.Sitemap = allSolutionPageData.map((solution) => ({
    url: withTrailingSlash(`${siteUrl}/solutions/${solution.slug}`),
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const industryEntries: MetadataRoute.Sitemap = allIndustryPageData.map((industry) => ({
    url: withTrailingSlash(`${siteUrl}/industries/${industry.slug}`),
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: withTrailingSlash(`${siteUrl}/blog/${post.slug}`),
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const documentationEntries: MetadataRoute.Sitemap = documentationArticles.map((article) => ({
    url: withTrailingSlash(`${siteUrl}/resources/documentation/${article.slug}`),
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...serviceLandingEntries,
    ...solutionLandingEntries,
    ...packageEntries,
    ...serviceEntries,
    ...solutionEntries,
    ...industryEntries,
    ...blogEntries,
    ...documentationEntries,
  ];
}
export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/api/",
          "/api",
          "/checkout",
          "/checkout/",
          "/payment/",
          "/payment",
          "/my-products",
          "/my-products/",
          "/customer/",
          "/customer",
          "/loading",
          "/error",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

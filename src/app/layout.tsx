import type { Metadata, Viewport } from "next";
import { Inter, Roboto_Condensed } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { Navbar } from "@/components/Navbar";
import { BannerPopup } from "@/components/BannerPopup";
import { RouteInteractionProvider } from "@/components/RouteInteractionProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomerAuthProvider } from "@/context/CustomerAuthContext";
import { JsonLd } from "@/components/JsonLd";
import {
  brand,
  brandLegal,
  companyContact,
  defaultOgImage,
  defaultOgImageAlt,
  siteUrl,
  tagline,
  technologyBrand,
  technologyDomain,
} from "@/lib/seo";
import "./globals.css";

const siteLogo = "/images/brand/navjyoti-logo-mark.png";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-roboto-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Navjyoti Technology | Software, AI & Digital Solutions – AIITZone`,
    template: `%s | Navjyoti Technology – AIITZone`,
  },
  description:
    "Navjyoti delivers software development, AI automation, ERP, CRM, HRMS, web and mobile solutions through AIITZone.com for businesses in Gurugram and beyond.",
  icons: {
    icon: siteLogo,
    shortcut: siteLogo,
    apple: siteLogo,
  },
  openGraph: {
    title: `Navjyoti Technology | Software, AI & Digital Solutions – AIITZone`,
    description:
      "AIITZone.com is Navjyoti's dedicated technology platform — enterprise software, AI automation, ERP, CRM, HRMS, web and mobile solutions for businesses in Gurugram, Delhi NCR and across India.",
    url: siteUrl,
    siteName: "Navjyoti Technology – AIITZone",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: defaultOgImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Navjyoti Technology | Software, AI & Digital Solutions – AIITZone`,
    description:
      "Navjyoti's technology platform AIITZone.com — AI, enterprise software, HRMS, ERP, web & app development and automation for Gurugram and global businesses.",
    images: [defaultOgImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: brandLegal,
    alternateName: [brand, "Navjyoti Global Solutions", "Navjyoti Global", "Navjyoti Technologies", "Navjyoti Technology"],
    legalName: brandLegal,
    url: siteUrl,
    logo: `${siteUrl}${siteLogo}`,
    slogan: tagline,
    description:
      "Navjyoti Global Solutions Pvt. Ltd. provides enterprise software, AI and digital solutions through its technology platform AIITZone.com — delivering AI solutions, ERP, CRM, HRMS, custom web & mobile development, automation and digital growth for businesses in Gurugram, Delhi NCR and across India.",
    telephone: companyContact.phone,
    email: companyContact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: companyContact.streetAddress,
      addressLocality: companyContact.city,
      addressRegion: companyContact.region,
      postalCode: companyContact.postalCode,
      addressCountry: companyContact.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: companyContact.geoLatitude,
      longitude: companyContact.geoLongitude,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "City", name: "Gurgaon" },
    ],
    knowsAbout: [
      "Software Development",
      "AI Solutions",
      "AI Agents",
      "Enterprise Software",
      "ERP Software",
      "CRM Development",
      "HRMS Software",
      "Digital Gate Pass",
      "Custom Web Development",
      "Mobile App Development",
      "Business Automation",
      "Cloud Solutions",
      "SEO",
      "Digital Marketing",
      "Branding",
    ],
    brand: {
      "@type": "Brand",
      name: technologyBrand,
      alternateName: ["AI IT Zone", "AIIT Zone", "AIITZone Technology"],
      url: siteUrl,
      logo: `${siteUrl}${siteLogo}`,
      description: "AIITZone.com is Navjyoti's dedicated technology and digital solutions platform.",
    },
    sameAs: [
      "https://www.linkedin.com/in/gurusharan-khurana-20225730/",
      "https://www.youtube.com/@navjyotiglobalsolutionspri5023",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Navjyoti Technology – AIITZone",
    alternateName: [technologyBrand, "AI IT Zone", technologyDomain],
    url: siteUrl,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${robotoCondensed.variable}`} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                var storageKey = "ngspl-theme";
                var theme = null;
                try { theme = window.localStorage.getItem(storageKey); } catch (error) {}
                if (theme !== "light" && theme !== "dark") {
                  theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
                }
                var root = document.documentElement;
                root.dataset.theme = theme;
                root.classList.toggle("dark", theme === "dark");
                root.style.colorScheme = theme;
              })();
            `,
          }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Script
          id="extension-attribute-cleanup"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                const extensionAttributes = ["bis_skin_checked"];
                const cleanNode = (node) => {
                  if (!node || node.nodeType !== 1) return;
                  for (const attr of extensionAttributes) {
                    if (node.hasAttribute(attr)) node.removeAttribute(attr);
                  }
                  if (node.querySelectorAll) {
                    for (const attr of extensionAttributes) {
                      node.querySelectorAll("[" + attr + "]").forEach((element) => element.removeAttribute(attr));
                    }
                  }
                };

                cleanNode(document.documentElement);

                new MutationObserver((mutations) => {
                  for (const mutation of mutations) {
                    cleanNode(mutation.target);
                    mutation.addedNodes.forEach(cleanNode);
                  }
                }).observe(document.documentElement, {
                  attributes: true,
                  childList: true,
                  subtree: true,
                  attributeFilter: extensionAttributes,
                });
              })();
            `,
          }}
        />
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <JsonLd data={websiteSchema} />
        <ThemeProvider>
          <CustomerAuthProvider>
            <RouteInteractionProvider>
              <Navbar />
              <main id="main-content">{children}</main>
              <Footer />
              <BannerPopup />
              <FloatingActions />
            </RouteInteractionProvider>
          </CustomerAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

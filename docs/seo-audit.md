# Navjyoti Global Solutions — Technical SEO Audit & Implementation

Site: **https://navjyotitechnologies.com** (canonical, non-www)
Stack: Next.js 15 (App Router) · Static rendering (`output` SSG + `generateStaticParams`)
Date: 2026-08-07

## Critical issues fixed (was causing self-compete / wrong-targeting)

### 1. Wrong canonical hostname
Every tag/canonical on the site referenced `www.navjyotiglobalsolution.com` (a different, non-live domain).

- Fix: `src/lib/seo.ts` now sets `siteUrl` default to `https://navjyotitechnologies.com` and derives every canonical, OG URL, sitemap `<loc>`, and robots `Sitemap:` URL from it.
- `.env.example` updated with `NEXT_PUBLIC_SITE_URL=https://navjyotitechnologies.com`.  `.env.local` intentionally leaves it unset so the code fallback is always the canonical domain.

### 2. Canonical collision (every page canonical → `/`)
The root layout did `alternates: { canonical: "/" }`. In Next.js this value is inherited by every child page that does not set its own `alternates.canonical`, so ALL pages self-canonicalized to the homepage.

- Fix: removed the canonical from `<RootLayout>`. Each public page now sets its own canonical via `createPageMetadata({ path })`.

### 3. Double brand suffix in `<title>`
Layout title template `%s | Navjyoti Global Solution` was appended to pages whose `title` already ended with `| Navjyoti Global Solution`, producing e.g. `… | Navjyoti Global Solution | Navjyoti Global Solution`.

- Fix: every page now passes a bare `title` (no brand) and the single layout template appends the brand once. Verified in built HTML for home, hubs, company, and all `[slug]` pages.

### 4. Missing/inconsistent structured data
- Root layout: added a `WebSite` JSON-LD and corrected the `Organization` schema to the legal name `Navjyoti Global Solutions Pvt. Ltd.`, real phone/email, address, geo, sameAs.
- Service / Solution / Industry `[slug]` pages: added `Service` + `BreadcrumbList` JSON-LD (provider, areaServed).
- Blog `[slug]`: added `Article` + `BreadcrumbList`.
- FAQPage schema is already emitted by `src/components/faq/FAQSection.tsx` — new pages deliberately do **not** duplicate it.

## ORPHAN pages indexed (previously not in sitemap)
Static category landing pages (real routes, no data slug): added to `sitemap.ts`:
`/services/{ai-automation,business-software-erp,cloud-growth-support,ecommerce-solutions,hospitality-software,web-digital-experience}` and `/solutions/{ai-business-assistants,education-erp,enterprise-operations,healthcare-management,hotel-management,restaurant-management}`.

## Sitemap & robots
- `sitemap.ts`: uses `siteUrl`, real `lastmod`, and now excludes dead/redirected/duplicate routes: `/careers`→`/company/careers`, `/company/process`→`/company/development-process`, `/company/technology`→`/company/technology-stack`, `/company/why-navjyoti`→`/company/why-choose-us`, and `/resources/blog`→`/blog`. 106 URLs total.
- `robots.ts`: disallows `/admin`, `/api`, `/loading`, `/error`; correctly points `Sitemap:` to the canonical domain.

## Admin
`/admin` is now `noindex, nofollow` (segment `layout.tsx`).

## Verification
- `tsc --noEmit` ✅ · `eslint . --max-warnings=0` ✅ · `npm run build` ✅
- Grep of `.next/server/app/*` confirmed unique titles, self canonicals, correct domain, `Service`/`BreadcrumbList`/`Article` JSON-LD, and admin `noindex`.

## Outstanding (Phase 2)
- Measure fresh Core Web Vitals after launch; optimize LCP (hero images).
- Execute the content plan in `seo-content-gaps.md` and `seo-keyword-map.md` (long-form service/industry pages, FAQ deep-dives).
- Submit the new sitemap from Google Search Console. → `seo-launch-checklist.md`.
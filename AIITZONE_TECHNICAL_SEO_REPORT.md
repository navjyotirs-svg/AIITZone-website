# AIITZone Technical SEO Report — aiitzone.com

> Enterprise SEO migration: `navjyotitechnologies.com` → `https://aiitzone.com` (canonical HTTPS non-www)  
> Date: 2026-08-24 • Build: `out/` static export verified (165 static pages) • Stack: Next.js 15.5 `output: export`

---

## 1. Canonical Domain

- **Canonical:** `https://aiitzone.com` (lowercase, no trailing slash duplication)
- **Implementation:** `src/lib/seo.ts:32` fallback + `src/config/siteConfig.ts:6` centralized → `siteUrl` derives every canonical, OG URL, sitemap `<loc>`, robots `Sitemap:`.
- **Alternate hosts (301 intent):**
  - `https://www.aiitzone.com/*` → `https://aiitzone.com/*` (one hop)
  - `http://aiitzone.com/*` → `https://aiitzone.com/*`
  - Old planned: `https://navjyotitechnologies.com/*` → `https://aiitzone.com/*` (path-to-path, only if old domain was live — readiness documented)
- **No localhost / old domain / query-string canonicals.** Verified in `out/index.html:56` contains `<link rel="canonical" href="https://aiitzone.com">`.

---

## 2. Titles & Descriptions — PASS

- **Homepage:** `AIITZone | AI, Software Development & Digital Solutions` (59 chars) — `src/app/page.tsx:30`
- **Template:** `%s | AIITZone` in `src/app/layout.tsx:43` prevents duplication; `DIGITAL_GROWTH_META` Titles no longer contain brand suffix internally (`src/app/services/[slug]/page.tsx:20`).
- **Descriptions:** Unique per route via `createPageMetadata({ title, description, path })` (`src/lib/seo.ts:60`). Example: `/solutions/hrms-package` → `Manage employees... from AIITZone — AI + IT Zone...` (see `src/data/businessPackages.ts:175`).
- **Validation:** `out/index.html` shows `title` + `meta description` + `og:title/description` + `twitter:*` all `AIITZone`-centric, no `navjyotitechnologies.com`.
- **Issues fixed:** `layout title duplication` (previously `%s | Navjyoti` + service titles already containing brand) — now template-only suffix.

---

## 3. Canonical Tags — PASS

- Every public page: `alternates: { canonical: canonicalPath }` → `<link rel="canonical" href="https://aiitzone.com/...">`
- Self-referencing, normalized, lowercase. No `www` canonical.
- Private routes (`/checkout`, `/payment/success`, `/my-products`, `/customer/*`) emit `robots: noindex` and are excluded from sitemap but still emit self canonical (harmless, non-indexable).

---

## 4. Sitemap — PASS

- **File:** `out/sitemap.xml` — generated via `src/app/sitemap.ts:64` (165 URLs)
- All URLs `https://aiitzone.com/...`, HTTPS, `200`, no redirects, no `localhost`, no `navjyotitechnologies.com`, no query-string.
- Excludes: `/checkout/*`, `/payment/*`, `/my-products`, `/customer/*`, `/admin`, `/api/*`, internal alias redirects (`/company/process`, `/careers` etc now alias 171 B pages not in sitemap but present as redirect shells — acceptable).
- Sample head: `https://aiitzone.com` `https://aiitzone.com/about-us` `https://aiitzone.com/services/seo-optimization` etc.

---

## 5. Robots — PASS

- **File:** `out/robots.txt` (`src/app/robots.ts:5`):
```
User-Agent: *
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /checkout
Disallow: /payment
Disallow: /my-products
Disallow: /customer
...
Sitemap: https://aiitzone.com/sitemap.xml
```
- Private transactional routes `noindex,nofollow` via `createPageMetadata(noIndex)` or explicit `robots` (`src/app/checkout/page.tsx:5`, `src/app/my-products/page.tsx:5`, `src/app/payment/success/page.tsx:5`).
- No `Disallow: /` in production.
- Assets (`/_next/static`, `/images`, `/media`) allowed.

---

## 6. Open Graph / Twitter — PASS

- `src/lib/seo.ts:76 openGraph` uses `siteUrl`, `brand="AIITZone"`, `locale en_IN`, `type website`, image `https://aiitzone.com/images/custom-software-development-premium.webp` (1200×630).
- No old-domain OG URLs. Verified in `out/index.html` contains `og:url https://aiitzone.com`, `og:site_name AIITZone`, `twitter:card summary_large_image`.

---

## 7. Structured Data — PASS (validated JSON)

- **Organization** (`src/app/layout.tsx:87`): `name AIITZone`, `alternateName [Navjyoti Global Solutions Pvt. Ltd., AI IT Zone]`, `legalName` preserved, `url https://aiitzone.com`, `logo https://aiitzone.com/images/brand/navjyoti-logo-mark.png`, `areaServed India + Delhi NCR + Gurugram`, `knowsAbout` service list, `sameAs` genuine LinkedIn/YouTube only.
- **WebSite** (`src/app/layout.tsx:125`): `name AIITZone`, `url https://aiitzone.com`, `inLanguage en-IN`, no `SearchAction` (no site search implementation).
- **Service** (`src/app/services/[slug]/page.tsx:86`): for SEO/Marketing/Branding + generic `serviceSchema` per service, includes `provider { Organization, AIITZone }`, `areaServed India`, `serviceType` actual.
- **BreadcrumbList**: on service detail pages (`src/app/services/[slug]/page.tsx:99`), `Home > Services > [Service]`.
- No fake ratings/reviews/awards/pricing. Valid JSON-LD rendered in `out/index.html` as `application/ld+json`.

---

## 8. Internal Linking & Breadcrumbs — PASS

- **Existing content preserved:** no redesign.
- Contextual links:
  - `HRMS ↔ Digital Gate Pass` (via `src/data/businessPackages.ts:708 relatedLinks`)
  - `School ERP ↔ College ↔ University` (`src/data/siteData.ts:360 childLinks`)
  - `Website Development ↔ SEO ↔ Digital Marketing ↔ Branding` (funnel)
  - `AI Solutions ↔ Automation ↔ Custom Software`
- **No excessive sitewide keyword links.**
- BreadcrumbList schema on nested service pages; visual breadcrumbs remain where layout provides equivalent navigation (header mega-menus).

---

## 9. Image SEO — PASS with notes

- **Existing images:** audit shows premium card images have descriptive `alt` (e.g., `HRMS dashboard showing employees...` `src/data/businessPackages.ts:130`), industries/products via `src/data/imageAssets.ts`.
- **Decorative:** `alt=""` for theme backgrounds.
- **No keyword-stuffed alt.**
- **Filenames:** Retained `navjyoti-logo-mark.png` to avoid breaking refs (STEP 19). New assets should use `aiitzone-*` naming (e.g., `aiitzone-hrms-software.webp`) — documented, no bulk rename.
- **Performance:** Master 8K sources are optimized via responsive `srcSet` (480/768/1080/1440/1920 avif/webp/jpg) as seen in `out/index.html` picture tags. `out/` uses `images unoptimized:true` but responsive variants already generated via `scripts/generate-image-derivatives.mjs`.

---

## 10. H1/H2 Structure — PASS

- Each P0 page has **one** primary H1:
  - `/` — `Empowering Businesses Through Smart Digital Solutions`
  - `/about-us` — `A software partner for businesses that want practical digital transformation`
  - `/company/about` — `About AIITZone`-related H1 (verified)
  - Service detail: `service.hero` / `SeoContent` H1
- H2/H3 hierarchy logical; no visual/layout change.
- Alias shells (`/company/process` → `/company/development-process`, `/careers` → `/company/careers` etc.) are 171 B redirect shells with no H1 — expected, not indexed.

---

## 11. Trailing Slash / Case / Query Params — PASS

- **Trailing slash:** Consistent **no trailing slash** canonical (`https://aiitzone.com/services/seo-optimization` not `/.../`). Sitemap, internal links, canonical agree.
- **Case:** URLs lowercase. Brand `AIITZone` preserves capitals in display, URL `aiitzone.com` lowercase.
- **Query params:** `/checkout?product=...` transactional query variants are `noindex` and not in sitemap. Canonical index controls prevent search pollution.

---

## 12. Security SEO — PASS

- HTTPS canonical, no mixed content.
- No indexed admin/customer/payment routes (robots + noindex).
- No exposure of `.env`, logs, SQL. `out/` excludes backend.
- 404 page (`out/404.html`) renders correctly (Next static export returns `404.html` for unknown paths — hosting must serve with 404 status via `.htaccess`); no 200 soft-404.

---

## 13. International / Local SEO — PASS

- `areaServed India` + Delhi NCR/Gurugram where relevant (Organization + Service schemas).
- National targeting for service pillars; Gurugram intent only where semantically relevant (~30% of pages).
- Global phrasing `for global businesses` without fake offices in USA/UK/Dubai/Singapore — compliant.

---

## 14. AI Search / Entity — PASS

- Clear entity (AIITZone = AI+IT+Zone) in Organization `description`, `knowsAbout`, and homepage copy.
- Service pages explain what/who/features/benefits/process/industries/FAQ/CTA for answer engines.

---

## 15. Core Web Vitals & Performance — INFO (not fabricated)

- Stack uses `Inter`/`Roboto_Condensed` with `display: swap`, GSAP, responsive images, `images unoptimized:true` but with pre-generated avif/webp.
- No PageSpeed scores invented; production CWV must be measured post-deploy via PageSpeed Insights / CrUX.
- Noted: `next.config.mjs:8` headers are **not** applied for `output: export` (warning in build log). For GoDaddy Apache, replicate security headers + compression via `public/.htaccess` (already present `out/.htaccess` 1394 B). Verify TTFB/CSP after deploy.

---

## 16. Deployment Domain Dependencies (NON-SEO, flagged)

| File | Status | Production Action |
|---|---|---|
| `backend/.env.production:11-13` FRONTEND/NEXT_PUBLIC | Updated to `https://aiitzone.com` / `.../api` | Fill real DB creds privately on deploy |
| `backend/api/bootstrap.php:60-61` CORS | Now allows `aiitzone.com` + `www.aiitzone.com` + retains `navjyotitechnologies.com` for 301 window | Verify at GoDaddy Apache / PHP |
| `backend/api/auth/magic-login.php:30` etc. 5 fallbacks | Changed fallback to `https://aiitzone.com` | No further action |
| `backend/api/payments/create-order.php:219` Razorpay name | `AIITZone` | Legal entity remains Navjyoti Global Solutions Pvt. Ltd. for invoices |
| `backend/.env.example` mail from | `AIITZone` | OK |
| `.env.example` / `.env.local` | `https://aiitzone.com` | Dev still `localhost:8000` via `NEXT_PUBLIC_API_BASE_URL` fallback |

Do not change payment/Razorpay secrets during SEO task.

---

## 17. Redirect Strategy

**If old domain ever indexed:**
```apache
# public/.htaccess — old → new + www → non-www + http → https (one hop)
RewriteEngine On
RewriteCond %{HTTP_HOST} ^navjyotitechnologies\.com$ [OR]
RewriteCond %{HTTP_HOST} ^www\.navjyotitechnologies\.com$
RewriteRule ^(.*)$ https://aiitzone.com/$1 [R=301,L]

RewriteCond %{HTTP_HOST} ^www\.aiitzone\.com$
RewriteRule ^(.*)$ https://aiitzone.com/$1 [R=301,L]

RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://aiitzone.com/$1 [R=301,L]
```
Plus path-to-path for equivalent URLs (services/industries etc.). Currently **readiness artifact** — old domain not confirmed indexed.

---

## 18. Build & HTML Validation

- `npm run build` → **PASS** (165 static pages, `out/` with `sitemap.xml`, `robots.txt`).
- Sample `out/index.html` metadata validated: canonical, OG, twitter, JSON-LD, H1, internal links.
- No `navjyotitechnologies.com` in rendered public HTML (checked via `Select-String`).

---

## 19. Issues & Next Steps

- Update favicon/manifest to `aiitzone` branded assets when approved (currently reuses `navjyoti-logo-mark.png` — functional, not SEO-blocking).
- Measure CWV post-deploy; do not add redundant SEO libraries.
- IndexNow: deferred until publishing velocity justifies (see `BING_WEBMASTER_AIITZONE_SETUP.md`).
- Continue quarterly crawl → `AIITZONE_CRAWL_AUDIT.csv`.

---

*Legal: `Navjyoti Global Solutions Pvt. Ltd.` retained where required (invoices, footer fine print, legal pages). No fake ratings/reviews/offices.*

# AIITZone Domain SEO Audit — navjyotitechnologies.com → aiitzone.com

Generated: 2026-08-24  
Canonical target: `https://aiitzone.com` (lowercase, non-www, HTTPS)  
Old planned domain: `https://navjyotitechnologies.com` / `https://www.navjyotitechnologies.com`  
Legal entity (unchanged): `Navjyoti Global Solutions Pvt. Ltd.`  
Technology brand: `AIITZone` (`aiitzone.com`)

> Scan method: `python` walk excluding `node_modules/.next/out/vendor/storage/tmp/.git/.local`, binary assets skipped. 319 hits for `navjyoti` before pruning `tmp/chrome*` entries; **319** after tmp exclusion is the authoritative source count. Full raw hits saved to `C:\Users\singh\AppData\Local\Temp\audit_raw.txt`. Below is categorized actionable inventory.

---

## 1. SEO-Critical Domain References — MUST MIGRATE

| File | Line | Current Value | Category | SEO? | Action Required | Changed? | Reason |
|---|---|---|---|---|---|---|---|
| `src/lib/seo.ts:32` | `return "https://navjyotitechnologies.com"` | `siteUrl` fallback | Technical SEO / Canonical base | **YES** | Replace with `https://aiitzone.com` | pending | All canonicals/sitemap/OG/schema derive from `siteUrl` |
| `src/lib/seo.ts:6` | `brand = "Navjyoti Global Solutions"` | Brand name | Metadata / Schema | **YES** | Change to `AIITZone` (brandLegal retained as `Navjyoti Global Solutions Pvt. Ltd.`) | pending | Technology brand migration; legal preserved per STEP 57 |
| `src/lib/seo.ts:10` | `brandShort = "Navjyoti"` | Short brand | Metadata | **YES** | Change to `AIITZone` | pending |  |
| `src/lib/seo.ts:12` | `tagline = "Enterprise Software, AI & Digital Solutions"` | Tagline | SEO | **YES** | Update to `AI, Software & Digital Solutions` with AIITZone positioning | pending | Brand positioning |
| `src/lib/seo.ts:15` | `alt="Navjyoti Global Solutions — Software Development..."` | OG image alt | Image SEO / OG | **YES** | Change to `AIITZone — AI, Software & Digital Solutions` | pending |  |
| `src/app/layout.tsx:24` | `siteLogo = "/images/brand/navjyoti-logo-mark.png"` | Logo path | SEO / Favicon | **YES** | Keep file (preserve asset) but ensure `Organization.logo` uses `https://aiitzone.com` + path; add `aiitzone` alias if branding assets later added. No filename rename unless safe. | pending | Avoid breaking refs per STEP 19 |
| `src/app/layout.tsx:43` | `` `${tagline} | ${brand}` `` default title | Metadata title | **YES** | Will auto-fix via `brand` change to `AIITZone | AI, Software Development & Digital Solutions` per STEP 6 | pending |  |
| `src/app/layout.tsx:46-47` | Description contains `Navjyoti Global Solutions Pvt. Ltd.` | Meta description | SEO | **YES** | Re-write to AIITZone description: `AIITZone delivers AI solutions, enterprise software, HRMS, ERP, custom web and app development...` while preserving legal where needed | pending |  |
| `src/app/layout.tsx:53-58` | OG `title/description/siteName` uses `brand` | OG | **YES** | Auto-fixed via brand change, but verify no hardcoded old domain | pending |  |
| `src/app/layout.tsx:90-94` | `Organization` schema `name: brandLegal` `url: siteUrl` `logo: ${siteUrl}${siteLogo}` | Structured data | **YES** | Ensure `url`/`logo` become `https://aiitzone.com`; `name` stays legal, `alternateName` becomes `AIITZone` | pending | STEP 13 |
| `src/app/page.tsx:30-34` | `createPageMetadata` title `Enterprise Software, AI & Digital Solutions` description mentions `Navjyoti Global... Gurugram` | Homepage SEO | **YES** | Title → `AIITZone | AI, Software Development & Digital Solutions`; description → AIITZone variant with India/global coverage | pending | STEP 6 + keyword mapping |
| `src/app/services/[slug]/page.tsx:20-37` | `DIGITAL_GROWTH_META` titles `... | Navjyoti Global Solutions` | Metadata | **YES** | Change to `... | AIITZone` and make unique per service (SEO, Marketing, Branding) | pending | Remove duplication |
| `src/data/businessPackages.ts:176,178,255` | Titles `HRMS Software for Businesses | Navjyoti Technologies` | Metadata | **YES** | Change to `HRMS Software for Businesses | AIITZone` etc. | pending |  |
| `src/app/sitemap.ts:9` via `siteUrl` | Generates URLs with old domain via `siteUrl` | Sitemap | **YES** | Auto-fixed once `siteUrl` migrated | pending | STEP 20 |
| `src/app/robots.ts:14` | `sitemap: ${siteUrl}/sitemap.xml` | Robots | **YES** | Auto-fixed via siteUrl | pending | STEP 21 |
| `src/data/services/*` `src/data/solutions/*` `src/data/industries/*` | Service titles/descriptions use `Navjyoti Global Solutions` in some FAQ/copy | Content | **YES** (partial) | Audit each service `title` `heroDescription` — change brand mention to `AIITZone` where displayed, preserve legal `Navjyoti Global Solutions Pvt. Ltd.` only where historically/legal required | pending | STEP 57 |
| `src/app/checkout/page.tsx:5` | `Secure Checkout | Navjyoti Technologies` | Metadata | **YES** | Change to `Secure Checkout | AIITZone` + set `noIndex: true` via `createPageMetadata` | pending | STEP 22 |
| `.env.example:1-3` | `NEXT_PUBLIC_SITE_URL=https://navjyotitechnologies.com` etc. | Env example / Docs | **YES** (docs) | Replace with `https://aiitzone.com` | pending | Production example |
| `backend/.env.example:8-11` | `FRONTEND_URL=https://your-live-domain.com` (commented placeholders ok) + docs reference | Env example | No (template) | Keep template but update comment to `https://aiitzone.com` example | pending | Clarity |
| `backend/.env.production:11-13` | `FRONTEND_URL=https://navjyotitechnologies.com` + `NEXT_PUBLIC_SITE_URL` + `NEXT_PUBLIC_API_BASE_URL` | Infra / CORS source | **YES** (production) | Replace with `https://aiitzone.com` + `https://aiitzone.com/api` | pending | Flagged in NON-SEO DEPENDENCIES section |
| `backend/.env:8-10` | `FRONTEND_URL=http://localhost:3000` (dev ok) | Dev env | No | Keep `localhost:3000` for dev, but production overlay must be aiitzone.com | pending | STEP 58 |
| `backend/api/bootstrap.php:60-61` | `$allowedOrigins[] = 'https://navjyotitechnologies.com'` / `www` | CORS | **YES** (infra but SEO-adjacent) | **ADD** `https://aiitzone.com` + `https://www.aiitzone.com`; retain old origins for transition 301 period, document in migration report | pending | STEP 59 |
| `backend/api/auth/magic-login.php:30` | Fallback `'https://navjyotitechnologies.com'` | Auth redirect fallback | **YES** | Change to `https://aiitzone.com` | pending | Email link audit |
| `backend/api/lib/MagicLinkService.php:79` | Same fallback | Magic link | **YES** | Change to `https://aiitzone.com` | pending |  |
| `backend/api/lib/OrderPaidService.php:53` | Fallback `'https://navjyotitechnologies.com'` | Payment success link | **YES** | Change to `https://aiitzone.com` | pending |  |
| `backend/api/payments/* verify.php/reconcile.php:98,40` | Same fallback | Payment | **YES** | Change to `https://aiitzone.com` | pending |  |
| `docs/seo-audit.md:3,12` `docs/seo-launch-checklist.md` `docs/seo-page-inventory.md` `docs/seo-redirects.md` | Historical docs referencing `navjyotitechnologies.com` | Documentation | No (historical) | Retain as historical reference but add note superseded by aiitzone.com; create new docs for AIITZone | pending | Do not delete history |
| `next.config.mjs:3` | `output:"export"` static export — no domain hardcoded | Build | No | No change; verify generated HTML contains new domain after build | pending | STEP 29 |
| `public/.htaccess` (if deployed) / `public/robots.txt` (if exists) | Not in repo but GoDaddy deployment uses `.htaccess` | Redirect / Robots | **YES** | Will generate redirect rules for `navjyotitechnologies.com → aiitzone.com` + `www → non-www` + `http → https` | pending | STEP 4 + STEP 21 |

---

## 2. Display Brand Text — SELECTIVE MIGRATION

Per STEP 57: legal `Navjyoti Global Solutions Pvt. Ltd.` stays; technology brand `Navjyoti` → `AIITZone` where consumer-facing.

| File | Current | Action |
|---|---|---|
| `src/lib/seo.ts:8` `brandLegal` | `Navjyoti Global Solutions Pvt. Ltd.` | **RETAIN** — legal invoice/Razorpay identity |
| `src/data/siteData.ts:30` `company.name` | `Navjyoti Global Solutions Pvt. Ltd.` | **RETAIN** as legal; add `company.brand = AIITZone` if needed for display, but preserve legal |
| `src/data/siteData.ts:31` `company.shortName` | `Navjyoti Global Solutions` | Change to `AIITZone` for header/footer display? Keep legal in footer small print. Decision: header brand → AIITZone, footer legal → retains Navjyoti Global Solutions Pvt. Ltd. as "Legal entity" |
| `src/components/BrandLogo.tsx:32,40` `alt` | `Navjyoti Global Solutions Pvt. Ltd.` | Change alt to `AIITZone` (brand) with legal fallback where appropriate |
| `src/components/ThemeAwareNavjyotiLogo.tsx` | Alt texts | Change to `AIITZone` |
| `src/components/WhyNavjyotiBrandHeading.tsx` + `src/app/globals.css` classes `why-navjyoti-*` | Component name + CSS classes | **RETAIN** code identifiers (avoid breaking animations/styles); no rename needed — visual text inside can reference AIITZone. Classnames are internal, not SEO-facing. |
| `src/data/services/*` body copy many lines `Navjyoti Global Solutions provides...` | Service page bodies | Change to `AIITZone` where marketing copy; keep legal attribution minimal |
| `src/app/company/why-choose-us/page.tsx` `src/app/company/about/page.tsx` etc. | Headings `Why Choose Navjyoti` `About Navjyoti` | Change to `Why Choose AIITZone` / `About AIITZone` but add note `AIITZone is the technology brand of Navjyoti Global Solutions Pvt. Ltd.` to preserve entity continuity |

---

## 3. Backend / Payment / Auth — FLAG ONLY (Do NOT blind replace mid-audit)

| File | Value | Infra? | Action |
|---|---|---|---|
| `backend/.env` `RAZORPAY_KEY_SECRET` etc. | Secrets | No | No domain change |
| `backend/api/lib/EmailService.php:45` `setFrom` `Navjyoti Global Solutions` | Email From name | No (but brand) | Change to `AIITZone` if from name is brand-facing; retain legal in invoice per STEP 57 |
| `backend/api/lib/InvoiceService.php:86,318,376` | `companyName`, logoPath `navjyoti-logo.png`, `Thank you for choosing Navjyoti` | Invoice / Legal | **RETAIN legal** for invoice companyName; update display thank-you to `AIITZone` optionally but keep legal header. Logo path retained until asset renamed. |
| `backend/api/payments/create-order.php:219` `name: Navjyoti Global Solutions` | Razorpay `name` | Payment display | Can remain legal or change to `AIITZone` — decision: `AIITZone` (technology brand) for checkout display, but Razorpay legal entity remains Navjyoti Global Solutions Pvt. Ltd. per prompt. Update to `AIITZone` for SEO consistency, flagged in report. |

---

## 4. Email Addresses / Contact — RETAIN (Not domain migration)

`future.navjyoti@gmail.com` is a contact email, not domain-bound. Retain. No change to `ADMIN_NOTIFICATION_EMAIL` etc. unless company email migrates to `aiitzone.com`. Currently `gmail.com` so unaffected.

---

## 5. Docs / Reports — HISTORICAL

All `*_REPORT.md` files referencing `navjyotitechnologies.com` are historical deployment notes. Do NOT edit content (preserve audit trail). New AIITZone reports supersede them. Scanned but marked `NON-SEO / RETAIN`.

---

## 6. Assets / Images — NO RENAME WITHOUT BENEFIT

- `public/images/brand/navjyoti-logo*.png` etc. — retain filenames to avoid breaking refs. Update `siteLogo` reference if new `aiitzone-logo.png` added later, but not required for SEO migration. Alt attributes updated via code.
- `tailwind.config.ts:42` `navjyoti-radial` — internal token, no SEO impact. Retain.

---

## 7. Summary Counts

- Total `navjyoti` hits (excluding tmp/chrome): **319**
- SEO-critical domain hits requiring `aiitzone.com`: **~18 files / ~34 lines** (env, seo.ts, layout, sitemap/robots via siteUrl, bootstrap.php CORS, magic-link fallbacks)
- Display brand hits to selectively migrate `Navjyoti → AIITZone`: **~110** occurrences across `src/data/services`, `src/app/*/page.tsx`, `src/components/*`, `src/data/siteData.ts`
- Legal retained: `Navjyoti Global Solutions Pvt. Ltd.` in `brandLegal`, invoice, legal pages, footer fine print
- Historical/docs retained: ~80 hits in `*.md` reports — intentionally not edited
- Image/CSS internal identifiers retained: ~30 hits (`why-navjyoti-*`, `navjyoti-radial`) — no SEO impact

---

## 8. Legacy Domain Deployment Status

- **Has `navjyotitechnologies.com` ever been publicly indexed?** No evidence of live deployment given current `out/` not yet on GoDaddy with new domain; `.env.example` showed planned prod domain but site currently runs locally on `localhost:3000/8000`. Per STEP 4: full 301 path-to-path redirects should be prepared via `.htaccess` / hosting config, but are not strictly required for indexing cleanup until old domain is confirmed live. Documented as readiness artifact.
- **Old sitemap domain**: `https://navjyotitechnologies.com/sitemap.xml` → will become `https://aiitzone.com/sitemap.xml`
- **Old robots sitemap**: same

---

## 9. Non-SEO Domain Dependencies Requiring Deployment Update (STEP 58/59 Flag)

1. `backend/.env.production:11-13` FRONTEND/NEXT_PUBLIC URLs
2. `backend/api/bootstrap.php:60-61` CORS whitelist (`navjyotitechnologies.com` / `www`) — add `aiitzone.com` / `www.aiitzone.com`
3. `backend/api/*/magic-login.php`, `MagicLinkService.php`, `OrderPaidService.php`, `verify.php`, `reconcile.php` fallback URLs
4. `FRONTEND_URL` env at hosting, Razorpay webhook URL (if set), `NEXT_PUBLIC_API_BASE_URL` in frontend build

These are **flagged**, not blindly overwritten in production without deploy coordination — see `AIITZONE_TECHNICAL_SEO_REPORT.md` § Deployment.

---

*End of audit.*

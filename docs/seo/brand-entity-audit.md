# Brand Entity Audit — Navjyoti / AIITZone (PHASE 1)

> Date: 2026-08-27 | Source: live `https://aiitzone.com/` + `out/` build (`src/app/layout.tsx:42`, `src/lib/seo.ts:6`, `src/config/siteConfig.ts:7`, `src/app/page.tsx:30`, `src/app/about-us/page.tsx:8`) | Reference: `docs/seo/entity-fact-sheet.md:1`

## Current Architecture (Before Fix)

| Page | Current Title | Current H1 | Current Schema | Problem |
|---|---|---|---|---|
| `/` (homepage) `src/app/page.tsx:30` | `Navjyoti Technology | Software, AI & Digital Solutions – AIITZone` (template `%s | Navjyoti Technology – AIITZone` `layout.tsx:44`) | `Navjyoti Technology Solutions for Modern Businesses` + eyebrow `Navjyoti Technology — ... · AIITZone.com` | `Organization name=Navjyoti Global Solutions Pvt. Ltd.` `brand=AIITZone` `WebSite name=Navjyoti Technology – AIITZone` | **Merged WebSite name** — Bing sees `Navjyoti Technology – AIITZone` as one string, not distinct `AIITZone` brand → weak disambiguation vs `Amizone`. Homepage H1 emphasizes Navjyoti, not `AIITZone by Navjyoti`. |
| `/about-us` `src/app/about-us/page.tsx:8` | `About Navjyoti Technology – AIITZone` | `Navjyoti Technology & Digital Solutions — Powered through AIITZone.com` | No dedicated `AboutPage` schema, inherits Organization/WebSite | H1 is Navjyoti-first, About not clearly `About AIITZone — Navjyoti's platform` (PHASE 10). No `Brand FAQ` block. |
| `/services/` hub | `Software Development Services in Gurugram | Navjyoti Technology` (via `services/page.tsx:6`) | `Complete software development services...` | No `CollectionPage` | Hub title omits `AIITZone` — inconsistent siteName. |
| `Organization` `layout.tsx:89` | `name=Navjyoti Global Solutions Pvt. Ltd.` `alternateName=[Navjyoti, Navjyoti Global Solutions, ... Navjyoti Technology]` | — | `alternateName` missing `AIITZone` variants? Actually `brand` has `AIITZone` but `alternateName` does not include `AIITZone` — Bing may not associate `AIITZone` query with Organization. | Add `AIITZone` alternate handling via `brand` is correct, but `WebSite alternateName` should carry typo variants. |
| `WebSite` `layout.tsx:153` | `name=Navjyoti Technology – AIITZone` `alternateName=[AIITZone, AI IT Zone, AIITZone.com]` | — | `og:site_name` via `seo.ts:109` = `Navjyoti Technology – AIITZone` | **Should be `AIITZone` per PHASE 5** to establish distinct brand; `alternateName` missing `AIITZone by Navjyoti`. |
| `og:site_name` / header logo alt | `Navjyoti Technology – AIITZone — Enterprise Software...` | logo alt `Navjyoti Global Solutions Pvt. Ltd. — AIITZone Technology Platform` | — | Alt is descriptive, not stuffed — OK but inconsistent with WebSite name. |

## Recommended Coherent Architecture (After)

| Scope | Recommended | Reason |
|---|---|---|
| **WebSite** `layout.tsx:153` | `name: "AIITZone"` `alternateName: ["AI IT Zone", "AIITZone by Navjyoti", "aiitzone.com"]` `og:site_name = AIITZone` | Establishes `AIITZone` as distinct technology brand entity for Bing typo disambiguation (PHASE 5). |
| **Organization** `layout.tsx:89` | `name: "Navjyoti Global Solutions Pvt. Ltd."` `alternateName: ["Navjyoti", "Navjyoti Technology", "Navjyoti IT"]` `brand: { @type: Brand, name: "AIITZone", alternateName: ["AI IT Zone"] }` + verified `logo/tel/email/address/sameAs` | Keeps legal org Navjyoti, brand AIITZone as Brand (not second Org) — per PHASE 6. |
| **Homepage title** `src/lib/seo.ts:24` / `layout.tsx:44` | `AIITZone by Navjyoti | Software, AI & Digital Solutions` ( `~48 chars`, contains AIITZone + Navjyoti + category) — alternative `Navjyoti Technology — AIITZone | Software, AI & Digital Solutions` if legal insists on Navjyoti first | Clearly contains all three signals without 100-char stuffing (PHASE 3). |
| **Homepage meta** `src/lib/seo.ts:32` | `AIITZone is Navjyoti's technology platform for custom software development, AI solutions, ERP, HRMS, web applications, mobile apps and business automation.` (`~155 chars`) | Brand-defining, not geo-stuffed (PHASE 4). |
| **Homepage H1/eyebrow** `src/app/page.tsx:44` | Eyebrow `AIITZone by Navjyoti — Enterprise Software, AI & Digital Solutions` + H1 with `AIITZone by Navjyoti` visible + `#entity-definition` paragraph already added | Gives crawlable above-fold relationship (PHASE 2). |
| **About H1** `src/app/about-us/page.tsx:19` | `About AIITZone — Navjyoti's Technology & Digital Solutions Platform` + sections Who is Navjyoti? What is AIITZone? Relationship, capabilities, industries, methodology, contact, profiles | Definitive entity page (PHASE 10). Current already has relationship list — tighten H1. |
| **Service titles** `SEO_KEYWORD_MAPPING_AIITZONE.md` | `{Service} | AIITZone by Navjyoti` e.g., `Custom Software Development | AIITZone by Navjyoti` | Consistent brand anchor, avoids 145 duplicate titles (PHASE 25). |
| **Internal anchors** | Variants `AIITZone`, `AIITZone by Navjyoti`, `Navjyoti Technology` naturally | Avoid exact keyword repeat (PHASE 28). |

## Action
- Update `src/config/siteConfig.ts:7` + `src/lib/seo.ts:24` + `src/app/layout.tsx:42/153` per above in one deploy (Phase 2-7).
- Verify rendered HTML `<title>`, `og:site_name`, `WebSite.name`, `Organization.brand.name` all consistent post-build.


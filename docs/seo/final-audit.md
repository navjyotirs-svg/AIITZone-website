# Final SEO / Entity / GEO Audit — Navjyoti Technology via AIITZone.com

> Date: 2026-08-27 | Stack: Next.js 15.5 `output: export` + GoDaddy Apache `public/.htaccess` | Canonical: `https://aiitzone.com` (non-www, HTTPS, trailingSlash) | Build: local `out/` 165 pages

## 1. Entity Architecture Before / After
- **Before (drift):** `src/config/siteConfig.ts` said `AIITZone` alone (`siteName AIITZone`, `brandName AIITZone`), while `src/lib/seo.ts` said master brand `Navjyoti`. Contradictory signals for Organization.
- **After:** `siteConfig` now `Navjyoti Technology – AIITZone`, `brandName Navjyoti`, `technologyBrand AIITZone`, `tagline Enterprise Software, AI & Digital Solutions` — aligned to `src/lib/seo.ts:6` and `docs/seo/entity-fact-sheet.md`. Single master brand Navjyoti, technology platform AIITZone.com. No separate legal org for AIITZone.

## 2. Navjyoti / AIITZone Association Status
- **Visible HTML:** Homepage `src/app/page.tsx:55` contains two crawlable paragraphs: “AIITZone.com is Navjyoti Global Solutions Pvt. Ltd.’s dedicated technology and digital solutions platform…” + newly added `#entity-definition` “AIITZone is Navjyoti's technology and digital solutions platform for enterprise software, AI, web applications, ERP, HRMS, automation and industry-specific digital solutions.” Not in canvas/image.
- **Footer:** `Navjyoti — Enterprise Software, AI & Digital Solutions — Technology platform: AIITZone.com` on every page.
- **About:** `src/app/about-us/page.tsx:55` dedicated “Navjyoti & AIITZone — Entity Relationship” list covering legal identity, why AIITZone, services, location, engagement.

## 3. Organization Schema Validation — PASS (with note)
- `src/app/layout.tsx:89` Organization: `@id /#organization`, `name = legalName (Navjyoti Global Solutions Pvt. Ltd.)`, `alternateName = [Navjyoti, Navjyoti Global Solutions, Navjyoti Global, Navjyoti Technologies, Navjyoti Technology]`, `brand = {AIITZone as Brand}`, `description` per fact sheet, `address/geo/contactPoint`, `knowsAbout` 15 services, `sameAs` 2 verified profiles. **No fake Organization for AIITZone.** Valid JSON-LD, matches visible content. Note: LinkedIn is currently a personal profile — upgrade to Company Page when available (see `entity-consistency-audit.md:4`).

## 4. WebSite Schema Validation — PASS (fixed)
- `src/app/layout.tsx:153` WebSite: `name = Navjyoti Technology – AIITZone`, `alternateName = [AIITZone, AI IT Zone, AIITZone.com]`, `inLanguage en-IN`, `publisher → /#organization`. **Removed** `SearchAction` to `/search` (no site search) — previously invalid. No fake `SearchAction`.

## 5. Robots Crawler Audit
- `src/app/robots.ts:5` → `out/robots.txt`: `User-Agent: * Allow: /` + disallow private `/admin /api /checkout /payment /my-products /customer`. **No AI bot block.** Sitemap line present.
- `public/.htaccess:4` does not challenge UAs. Must verify live `https://aiitzone.com/robots.txt` matches local after deploy.

## 6. OAI-SearchBot Accessibility — INTENDED ALLOWED, LIVE BLOCKED INDIRECTLY
- Intended: Allowed via wildcard. No `Disallow`. Live homepage fetch via WebFetch (which uses OAI-like UA) returned 200, but hub probe shows 403 on `/services/` and `/solutions/` — retrieval for those hubs will fail (see §12).

## 7. Anthropic Retrieval (Claude-User) — INTENDED ALLOWED
- Same as §6. Wildcard Allow. Training bots (`GPTBot`, `ClaudeBot`) not explicitly blocked — separation to be decided per `ai-crawler-policy.md:2`. Do not add training block without explicit policy.

## 8. Googlebot Accessibility — INTENDED ALLOWED, LIVE PARTIAL 403
- Robots Allow. No WAF challenge configured intentionally. Live: `/` , `/company/` , `/industries/` = 200 (good for AI Overviews grounding), but `/services/` , `/solutions/` = 403 → **critical** — those LCP hubs must be crawlable for category queries (software development company Gurugram etc.).

## 9. Bingbot Accessibility — same as §8 (Bing/Copilot shares sitemap + Bing Places per PHASE 25).

## 10. Sitemap Health — PASS (local) / LIVE TO VERIFY
- Local `out/sitemap.xml` via `src/app/sitemap.ts:64` trailingSlash: ~165 URLs, all `https://aiitzone.com/.../`, `200`, no `localhost`. Excludes private. Reported `out/sitemap.xml` count 145 after last minimal build (varies with doc count) — still covers all hubs + 30+ services + industries + docs. Live `https://aiitzone.com/sitemap.xml` WebFetch hit error/timeout earlier — re-probe after 403 fix and deploy latest `out/sitemap.xml`.

## 11. IndexNow Status — NOT YET IMPLEMENTED (per PHASE 26)
- Bing Webmaster verification + IndexNow submission deferred until 403 fixed and publishing velocity justifies. Current sitemap is the IndexNow fallback. Add `BING_WEBMASTER_AIITZONE_SETUP.md` already exists — verify property and add IndexNow key/API after hub fix.

## 12. 403 / 404 / 5xx Status — FAIL → ACTION
- **403 FAIL list (live 2026-08-27 probe):** `https://aiitzone.com/services/` and `https://aiitzone.com/solutions/` = **403**. These are **indexable parent pages** (`src/app/sitemap.ts:11` `services`, `solutions` staticRoutes, and `serviceLandingRoutes`/`solutionLandingRoutes`). Child services (e.g., `/services/website-development/`, `/services/seo-optimization/`) likely also at risk if hub rewrite fails. `out/services/index.html` and `out/solutions/index.html` exist locally — suggests stale deploy or perms. See `docs/seo/production-audit.md` for fix: redeploy `out/` + `public/.htaccess` with `644` perms, re-test `curl -A Googlebot` and `OAI-SearchBot`.
- **404 / 5xx:** No soft 404 observed; `out/404.html` exists for static export.

## 13. Case-Study Inventory (PHASE 17)
- Source: `src/data/siteData.ts` portfolioItems (4 items with result: “42% faster admin”, “28% lower billing time” etc.) + `src/data/services/*` `useCases` per service (1-2 per service, e.g., Hotel, School, Hospital). Testimonials `src/components/testimonials/TestimonialsSection` 12 items with client approval note. **No invented clients.** Strengthen by adding per-case-study dedicated pages under `/case-studies/` with architecture/modules/timeline/screenshots — currently hub exists.

## 14. Documentation Inventory (PHASE 37)
- `src/data/documentation/*` → 30+ articles (`getting-started`, `business-software`, `industry-software`, `ai-automation`, `cloud-integrations`, `troubleshooting`) with `updatedAt`, `readMinutes`, `sections` → `src/app/resources/documentation/[slug]/page.tsx:27` emits `Article` OG + `BreadcrumbList`. Short descriptions previously <90 chars now expanded to 125-145 via fix-docs script (now 130+). To improve citability, add original screenshots/diagrams.

## 15. Original-Content Inventory (PHASE 10, 32-33)
- Non-commodity: HRMS pricing/packages (`src/data/businessPackages.ts` with comparison matrix), service-specific FAQs (`src/data/faqs/serviceFAQs.ts`), industry workflows in service `overviewDescription`. Generic blog posts remain minimal (3). Increase original case-study architecture, deployment checklists, cost drivers, integration guidance per PHASE 20.

## 16. External Citation Inventory (PHASE 22)
- Currently 2 verified `sameAs` (LinkedIn personal, YouTube). No spam citations. Prioritize quality: industry associations, directories, partner/customer references, conference pages. Track in `entity-consistency-audit.md` — do not buy packages.

## 17. Social Entity Consistency (PHASE 47)
- `siteConfig.social` + `layout sameAs` + `Footer` all show LinkedIn/YouTube above. Bios per fact sheet: “NAVJYOTI — Enterprise Software, AI & Digital Solutions — Technology platform: AIITZone.com”. Facebook/Instagram/X not yet available — correctly omitted, not faked.

## 18. Google Business Profile Status (PHASE 24)
- Unknown live status — to audit on GBP dashboard per `entity-consistency-audit.md:7`. Must ensure name `Navjyoti Global Solutions Pvt. Ltd.` (not keyword-stuffed), category Software Company, website `https://aiitzone.com`, same phone/address, services list matches fact sheet.

## 19. Bing Places Status (PHASE 25)
- To verify via Bing Places, same NAP as GBP. Important for Copilot.

## 20. Branded Query Visibility (PHASE 27)
- To monitor via GSC: brand discovery `AIITZone`, `AIITZone.com`, master brand `Navjyoti Technology`, commercial `software development company Gurugram`. Local build shows titles `Navjyoti Technology | ... – AIITZone` correctly targeting these clusters (see `SEO_KEYWORD_MAPPING_AIITZONE.md` to avoid cannibalization).

## 21. AI-Search Citation Tests (PHASE 39) — TEMPLATE (run monthly post-403-fix)
- Prompts: “What is AIITZone?”, “Who operates AIITZone.com?”, “Is AIITZone related to Navjyoti?”, “What technology services does Navjyoti provide?”, “Software development companies in Gurugram”, “ERP development companies in Gurugram”, “HRMS providers in Gurugram”. Record: appeared?, URL cited, relationship correct?, outdated?, competitors cited. **Do not prompt-engineer to force brand.**

## 22. Missing Authority Signals
- No Company LinkedIn page yet (only personal), no GBP verification screenshot, no dedicated case-study pages with architecture/screenshots, limited original research, no author `Person` schema (PHASE 18) — add real author profiles when publishing editorial content.

## 23. Content Gaps
- Hub 403 blocks entire service/solution citation surface. No `How to Choose a Software Development Company in Gurugram` (PHASE 14) or comparison content (PHASE 29) yet. Industry hubs need differentiated workflows, not name-swapped templates.

## 24. Competitive Gaps
- Without hub fix, competitors with crawlable `/services/` will dominate category AI citations (Success Level 3). After fix, need local authority (Gurugram/Delhi NCR) natural phrases and case-study evidence to earn “best/top” eligibility without superlatives (PHASE 14).

## 25. 30 / 60 / 90-Day Action Plan
- **Day 0-7 (BLOCKER):** Redeploy `out/` + `public/.htaccess`, fix 403 on `/services/` `/solutions/`, re-test all sitemap URLs for 200 (see `production-audit.md`), verify `robots.txt`/`sitemap.xml` live, no `llms.txt` dependency (PHASE 38).
- **30 days:** Verify GBP/Bing Places, create Company LinkedIn, publish 2 case-study deep dives (architecture + outcome), add `Person` author where needed, keep `Organization`/`WebSite` validated.
- **60 days:** Publish decision content (“How to Choose ERP Partner”, “HRMS Pricing Factors”, comparison HRMS vs HRMS+Gate Pass), strengthen industry pages with real workflows (PHASE 16), add video demos (YouTube, PHASE 21) embedded on matching pages.
- **90 days:** Build external corroboration (1-2 quality citations), submit IndexNow on new/updated pages, run first AI answer testing suite (PHASE 39) and log in `docs/seo/ai-citation-tests.md`, iterate content per information-gain audit (PHASE 32).

## 26. Final Rule Compliance
- No claim “AIO completed / Navjyoti will rank #1 / ChatGPT will recommend Navjyoti”. Goal per fact sheet is to maximize **discovery → entity understanding → trust → retrievability → citability → recommendation eligibility** through factual, useful, authoritative content. This audit records **evidence**, not promises.


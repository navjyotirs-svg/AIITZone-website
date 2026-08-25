# SEO Launch Checklist — navjyotitechnologies.com

## Phase 1 — technical fixes (DONE, verified)
- [x] `tsc --noEmit` passes
- [x] `eslint . --max-warnings=0` passes
- [x] `npm run build` succeeds (SSG)
- [x] Canonical host = `https://navjyotitechnologies.com` everywhere
- [x] Unique, self-referential canonical on every public page (no `/` collision)
- [x] Single brand suffix per `<title>`
- [x] `robots.txt` disallows `/admin`, `/api`, `/loading`, `/error`; Sitemap URL correct
- [x] `sitemap.xml` correct domain, excludes redirect/dups, includes all static landing pages (106 URLs)
- [x] Admin page `noindex, nofollow`
- [x] JSON-LD: Organization + WebSite (root); Service + BreadcrumbList (service/solution/industry), Article + BreadcrumbList (blog), FAQPage via FAQSection
- [x] `NEXT_PUBLIC_SITE_URL` intentionally unset in `.env.local` (code defaults to canonical)

## At launch
- [ ] Serve site from `https://navjyotitechnologies.com`
- [ ] Confirm `/robots.txt` and `/sitemap.xml` publicly reachable
- [ ] If legacy host previously indexed → server-level 301 to canonical host before re-crawl
- [ ] Submit `sitemap.xml` in Google Search Console
- [ ] Spot-check `<link rel="canonical">` and `<title>` via view-source on hubs + a few `[slug]` pages

## Post-launch (first 2 weeks)
- [ ] Confirm `/admin` and `/api` are not being indexed (robots + meta)
- [ ] Measure Core Web Vitals; optimize LCP (hero images) if orange/red
- [ ] Review GSC: Coverage (no "Duplicate, submitted URL not selected", "Duplicate without canonical"), Rich results, Page indexing
- [ ] Add any new official profiles to `Organization.sameAs`
- [ ] Start content work from `seo-keyword-map.md` + `seo-content-gaps.md`
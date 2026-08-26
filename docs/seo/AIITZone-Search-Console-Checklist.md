# Search Console & Bing Webmaster Checklist — aiitzone.com

## 1) Google Search Console — Domain Property (PRIORITY)

**Preferred:** Domain property `aiitzone.com` via DNS TXT (captures all subdomains/protocols).

Steps:
1. https://search.google.com/search-console → Add property → Domain → enter `aiitzone.com`
2. Add DNS TXT at GoDaddy DNS (aiitzone.com): `google-site-verification=…` (value from GSC)
3. Verify → wait for DNS propagation (TTL 1h)
4. Fallback if DNS blocked: URL-prefix `https://aiitzone.com/` + HTML file or meta tag via `src/app/layout.tsx` (not preferred).

**After verification:**
- Submit sitemap: `https://aiitzone.com/sitemap.xml` (generated `src/app/sitemap.ts`, 137 URLs, `weekly/monthly`, priority 1.0–0.6)
- Submit `robots.txt`: `https://aiitzone.com/robots.txt` (allows `/`, disallows `/admin,/api,/checkout,/payment,/my-products,/customer`)
- Settings → Canonical domain already `https://aiitzone.com` (non-www chosen `src/lib/seo.ts:4`) — ensure no www duplicate in internals.
- Performance filters to create:
  - `navjyoti`, `navjyoti it`, `navjyoti technology`, `navjyoti technologies`, `aiitzone`, `aiit zone`

## 2) URL Inspection — Priority Queue (request indexing in this order)

Do NOT mass-request all 165 at once.

1. `/` (homepage) — must return: Indexing allowed YES, Crawl allowed YES, Fetch SUCCESS, User canonical `https://aiitzone.com/`, Google canonical `https://aiitzone.com/`, Mobile usability valid, HTTPS valid
2. `/about-us` (entity)
3. `/contact-us` (NAP)
4. `/services`, `/solutions`, `/industries`
5. `/services/website-development`, `/services/custom-software-development`, `/services/erp-software`, `/services/hrms-development`
6. `/services/ai-agents`, `/solutions/ai-business-assistants`
7. `/industries/restaurant`, `/industries/hospital`, `/industries/school`
8. `/case-studies`, `/resources/faqs`, `/resources/documentation`
9. Then progressively allow natural discovery for remaining 120.

**If URL not indexed:**
- Check Coverage: `Crawled – currently not indexed` → improve internal links / content uniqueness
- `Duplicate without user-selected canonical` → check canonical tag vs sitemap (must be self-canonical `src/lib/seo.ts:87` alternates.canonical)
- `Discovered – not indexed` → add internal contextual link from hub

## 3) Bing Webmaster Tools

1. https://www.bing.com/webmasters → Add site `https://aiitzone.com`
2. Verify via same DNS TXT or import from GSC (one-click)
3. Submit sitemap `https://aiitzone.com/sitemap.xml`
4. Enable IndexNow if backend can POST safely (Next static export: generate key `https://aiitzone.com/{key}.txt` and POST `https://api.indexnow.org/indexnow` on publish). Do not spam IndexNow for unchanged URLs.

## 4) Diagnostic Queries (post-deployment, field)

- `site:aiitzone.com` — record visible indexed URLs, homepage visibility, unexpected duplicates
- `"aiitzone.com"` / `"AIITZone"` / `"AIIT Zone"` — should return aiitzone.com first, not Ajit Zone (success = entity disambiguation)
- `"Navjyoti IT"` / `"Navjyoti Technology"` — should resolve to aiitzone.com after entity signals propagate (2–4 weeks)
- Check SERP snippet: title `Navjyoti Technology … AIITZone`, correct favicon, no unrelated “Ajit Zone clothing Surat”

## 5) Weekly / Monthly Monitoring (`docs/seo/search-console-monitoring.md`)

Weekly: Clicks, Impressions, CTR, Avg position, Indexed vs Not indexed, CWV, Query growth for `navjyoti` vs `aiitzone` cohorts, Brand SERP screenshot.
Monthly: Top landing pages, conversion from organic (GA4), cannibalization audit (same query → multiple URLs), new query opportunities, backlink changes.

## 6) Evidence Before Completion

Do not mark SEO “complete” until:
- Homepage inspected = indexed or crawlable with no errors
- sitemap 200, valid XML, absolute canonicals, no localhost
- robots 200, Sitemap line present
- Organization + WebSite schema validates (Rich Results Test: 0 errors)
- `site:aiitzone.com` shows homepage + at least 30 indexed URLs
- Branded `AIITZone` query returns aiitzone.com in top results (not Ajit Zone)

## 7) Credentials Needed

- GoDaddy DNS access for aiitzone.com (to add TXT + verify apex vs www redirect)
- GSC owner email (future.navjyoti@gmail.com per `companyContact`)
- Bing Webmaster same email

## 8) Quick Verification Commands (local)

```bash
# should return 200 + canonical https://aiitzone.com/
curl -I https://aiitzone.com/
curl -s https://aiitzone.com/robots.txt
curl -s https://aiitzone.com/sitemap.xml | head -n 20
```


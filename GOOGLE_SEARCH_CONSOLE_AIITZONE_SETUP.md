# Google Search Console Setup — AIITZone (aiitzone.com)

> Canonical: `https://aiitzone.com` (HTTPS, non-www). Sitemap: `https://aiitzone.com/sitemap.xml`  
> This is a manual DNS-verification guide. No tokens are fabricated.

---

## 1. Add Domain Property (recommended — covers all subdomains/protocols)

1. Go to https://search.google.com/search-console
2. Click **Add property** → choose **Domain** (not URL prefix)
3. Enter `aiitzone.com`
4. Google will provide a DNS TXT record, e.g. `google-site-verification=...`

### DNS TXT Setup (example — adapt to your DNS provider: GoDaddy / Cloudflare / etc.)

1. Open DNS management for `aiitzone.com`
2. Add record:
   - **Type:** `TXT`
   - **Host / Name:** `@` (or blank, depending on provider)
   - **Value:** the exact `google-site-verification=...` string from Search Console
   - **TTL:** 3600 or default
3. Save and wait for propagation (5 min – 2 hrs). Verify via `dig TXT aiitzone.com` or provider’s DNS check.
4. Return to Search Console → **Verify**.

> **Do not** commit the verification token to git. Keep it in DNS and password manager only.

### Alternative: URL-Prefix Property (if domain property is not possible)

- Add `https://aiitzone.com` as URL prefix → verify via HTML file (`google*.html` in `public/`), meta tag (`<meta name="google-site-verification">`), or DNS. Domain property is preferred.

---

## 2. Old Domain (if ever indexed)

If `navjyotitechnologies.com` was ever live/indexed:

1. Keep its property in Search Console.
2. Implement path-to-path `301`:
   - `https://navjyotitechnologies.com/*` → `https://aiitzone.com/*`
   - See `.htaccess` snippet in `AIITZONE_TECHNICAL_SEO_REPORT.md`.
3. Use **Settings → Change of Address** (only if both properties are verified and 301s are live).  
   If the old domain was **never** indexed/launched (current state: local-only deployment), **do not** perform Change of Address — document that migration redirects are readiness-only.

---

## 3. Submit Sitemap

1. In the `aiitzone.com` property → **Sitemaps** (left nav)
2. Enter `sitemap.xml`
3. Submit. Expect `https://aiitzone.com/sitemap.xml` → `200`, HTTPS, no redirects.

Verify inclusion: `out/sitemap.xml` after `npm run build` contains only canonical `https://aiitzone.com/...` URLs (see crawl audit). No `localhost`, no old domain, no query-string junk, no checkout/payment/customer routes.

---

## 4. Inspect Priority Pages

Use **URL Inspection** for each P0 page:

- `https://aiitzone.com/`
- `https://aiitzone.com/services/seo-optimization`
- `https://aiitzone.com/services/digital-marketing`
- `https://aiitzone.com/solutions/hrms-digital-gatepass`
- `https://aiitzone.com/solutions/hrms-package`
- `https://aiitzone.com/services/website-development`
- `https://aiitzone.com/contact-us`
- `https://aiitzone.com/book-demo`

Expect: **URL is on Google**, canonical = self, no `noindex`, no duplicate, Core Web Vitals nominal.

Click **Request Indexing** for homepage + 2–3 pillars (do not bulk-request 100 URLs on day one).

---

## 5. Configure Enhancements

- **Performance:** Monitor Core Web Vitals (LCP/CLS/INP) under **Experience**.
- **Coverage / Indexing:** Weekly review for `Submitted and indexed` vs `Excluded`. Investigate any `Crawled - currently not indexed` or `Duplicate without user-selected canonical`.
- **Sitemaps:** Recheck daily for 3 days after launch.
- **Manual actions / Security:** Should be clean; address immediately if flagged.

---

## 6. Ongoing

- Weekly: Indexing + CWV + Queries (which keywords drive `AIITZone` impressions).
- Monthly: Compare `Queries` vs `SEO_KEYWORD_MAPPING_AIITZONE.md` pillars; tune titles/descriptions where CTR < 2%.
- Quarterly: Full crawl → update `AIITZONE_CRAWL_AUDIT.csv`.

---

## 7. Verification Snippet (if using HTML tag — optional)

If DNS is unavailable, add to `src/app/layout.tsx` (head):

```html
<meta name="google-site-verification" content="PASTE_TOKEN_HERE" />
```

Remove after verification or keep — either is valid, but DNS domain property is preferred for `aiitzone.com`.

---

*After verification, submit Bing Webmaster Tools (see `BING_WEBMASTER_AIITZONE_SETUP.md`) and optionally IndexNow.*

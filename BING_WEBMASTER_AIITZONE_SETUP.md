# Bing Webmaster Tools Setup — AIITZone (aiitzone.com)

> Canonical: `https://aiitzone.com`. Sitemap: `https://aiitzone.com/sitemap.xml`  
> Bing powers Yahoo, DuckDuckGo, and partially AI answer engines.

---

## 1. Add & Verify Site

1. Go to https://www.bing.com/webmasters/
2. Sign in (Microsoft account) → **Add a site** → enter `https://aiitzone.com`
3. Verification options:
   - **DNS TXT** (recommended if you verified GSC via DNS — Bing can import GSC verification)
   - **Import from GSC:** Bing → **Import from Google Search Console** → authorize same Google account that verified `aiitzone.com` domain property. Fastest if GSC is already verified.
   - **Meta tag:** `<meta name="msvalidate.01" content="PASTE_TOKEN">` in `src/app/layout.tsx`
   - **XML file:** `BingSiteAuth.xml` in `public/`

> Do not commit tokens. Use Import from GSC if available.

---

## 2. Submit Sitemap

1. Webmaster Tools → **Sitemaps** → **Submit Sitemap**
2. Enter `https://aiitzone.com/sitemap.xml`
3. Verify fetch = `Success`, URLs discovered matches `AIITZONE_CRAWL_AUDIT.csv` count (~106 + service/solution expansions).

---

## 3. URL Inspection & IndexNow

### URL Inspection

- **URL Inspection** → submit `https://aiitzone.com/` and 2–3 P0 pages → **Submit for indexing** → check **Index Explorer** after 24h.

### IndexNow (optional, recommended for Bing-first indexing)

- Bing/Yandex support IndexNow for instant URL pushes.
- **Evaluate:** If `aiitzone.com` publishes ≥ weekly (blog/news) and hosting allows key file, IndexNow adds value. For a largely static service site, gains are marginal.
- **If implemented:**
  1. Generate key at https://www.indexnow.org/
  2. Host `https://aiitzone.com/<key>.txt` (key file)
  3. On publish/update, POST to `https://api.indexnow.org/indexnow` with `{ host: "aiitzone.com", key, keyLocation, urlList }`
  4. Alternatively use Cloudflare/Bing plugin.
- **Current recommendation:** Do not add fragile infrastructure until publishing velocity justifies it. Document as **Deferred** in `AIITZONE_TECHNICAL_SEO_REPORT.md`.

---

## 4. Configure

- **Crawl Control:** Leave default unless crawl spikes.
- **Backlinks:** Review weekly.
- **SEO Reports:** Address any `Block by robots.txt` for intended indexables.
- **Geo-targeting:** Bing does not use manual geo target; ensure `hreflang` is not needed (single `en-IN` site).

---

## 5. Ongoing

- Weekly: Sitemap + Index Explorer + Crawl Stats.
- Monthly: Compare Bing `Search Performance` vs GSC Queries.
- Quarterly: Re-crawl → re-submit sitemap.

---

## 6. GBP / Social Tie-In

- Ensure `https://aiitzone.com` is the URL used in LinkedIn/YouTube (`src/lib/seo.ts:24 sameAs`) and Google Business Profile if eligible (do not create fake GBP — only if AIITZone is eligible per `STEP 38`).

---

*After Bing, confirm Cloudflare/GoDaddy does not block Bingbot and `robots.ts:7` allows `/` (it does — disallows only private paths).*

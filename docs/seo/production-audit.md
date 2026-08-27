# Production Discovery Audit — aiitzone.com (PHASE 0)

> Date: 2026-08-27 04:50 UTC | Env: Live + local `out/` build (`next build` 165 pages). Method: live `WebFetch` + local `out/` file presence + `src/app/sitemap.ts` / `public/.htaccess` review.

## Critical Hubs — Live Status (must be 200)
| URL | Live observed | Expected | Notes |
|---|---|---|---|
| https://aiitzone.com/ | **200** (WebFetch body received) | 200 | OK |
| https://aiitzone.com/company/ | **200** | 200 | OK |
| https://aiitzone.com/services/ | **403** | 200 | **FAIL — blocks AI/search citation** |
| https://aiitzone.com/solutions/ | **403** | 200 | **FAIL** |
| https://aiitzone.com/industries/ | **200** | 200 | OK |
| https://aiitzone.com/resources/ | not yet probed | 200 | To probe |
| https://aiitzone.com/case-studies/ | not yet probed | 200 | To probe |
| https://aiitzone.com/contact-us/ | not yet probed (expected 200) | 200 |  |
| https://aiitzone.com/about-us/ | not yet probed (expected 200) | 200 |  |

## Sitemap Health — Local
- File: `out/sitemap.xml` generated via `src/app/sitemap.ts:69`. Last build: 165 static pages, all `https://aiitzone.com/.../` with trailing slash, `lastModified: today`.
- Sample `<loc>`: `https://aiitzone.com/`, `/about-us/`, `/services/seo-optimization/` etc. No `localhost`, no `navjyotitechnologies.com`, no query-string.
- Excludes private: `/checkout`, `/payment`, `/my-products`, `/customer`, `/admin`, `/api` per `src/app/robots.ts:11` + `noIndex` metadata — correct.
- Current `out/sitemap.xml` count on last build: ~145-165 (varies with doc/blog count). No 301/308 entries — all canonical.

## Why 403 Matters for GEO
AI retrieval (`OAI-SearchBot`, `Claude-User`, `Bingbot`) cannot cite a 403 URL. `/services/` and `/solutions/` are **parent intents** for commercial queries (software development company Gurugram, ERP/HRMS/AI development company). Until 200, PHASE 10-17 content has no surface area.

## Root Cause Hypothesis
- Local `out/services/index.html` and `out/solutions/index.html` exist; `public/.htaccess:31-43` already handles both `/services` and `/services/` via `DOCUMENT_ROOT/$1/index.html` rewrite + `DirectoryIndex index.html`.
- Live host may be serving an older `out/` without those `index.html` files or with 403 file permissions, or an `.htaccess` prior to fix `7bee4c3 trailingSlash` is still deployed. The `403` is not from `robots.txt` (robots never returns 403) — it is Apache/file-permission or WAF.

## Immediate Fix (before any AIO)
1. `npm run build` locally (done 2026-08-27) → verify `out/services/index.html` (XXX KB, contains `<link rel="canonical" href="https://aiitzone.com/services/">` via `src/lib/seo.ts:96 ensureTrailingSlash`).
2. Redeploy **entire `out/` + `public/.htaccess`** to GoDaddy `public_html` with `644` perms (deploy script `deploy.log` should show `out/.htaccess` included, fix `da493f5`).
3. `curl -I https://aiitzone.com/services/` (and with `User-Agent: OAI-SearchBot`, `Googlebot`) — expect `HTTP/1.1 200`, not `403`.
4. Re-run sitemap audit: `curl https://aiitzone.com/sitemap.xml | grep -c "<loc>"` and spot-check 20 URLs for `200`.

## Child Routes Spot Check (to do after hub fix)
- `/services/website-development/`, `/services/erp-software/`, `/services/hrms-development/`, `/services/seo-optimization/`, `/services/ai-agents/` — expect 200, self-canonical `https://aiitzone.com/services/<slug>/`.
- `/industries/restaurant/`, `/industries/school/` — expect 200.
- `/solutions/hrms-package/` etc — expect 200.
- Alias redirects `/careers → /company/careers`, `/company/process → /development-process` — expect `308` or `200` with `noIndex`, not duplicate indexable.

## robots.txt — Live vs Local
- Local `out/robots.txt`: `Allow: /` + disallows as in `src/app/robots.ts:11`. No AI bot block.
- Live `https://aiitzone.com/robots.txt` to be re-fetched post-deploy — must match local and contain `Sitemap: https://aiitzone.com/sitemap.xml`.

## Next Re-test Checklist
- [ ] Hub 403 resolved
- [ ] Sitemap 100% 200
- [ ] `robots.txt` matches local
- [ ] `sitemap.xml` accessible to `OAI-SearchBot`/`Claude-User`
- [ ] Document results back here with date + HTTP codes


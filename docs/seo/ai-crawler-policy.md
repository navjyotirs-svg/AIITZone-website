# AI Crawler & Search Crawler Access Policy — aiitzone.com

> Last audited: 2026-08-27 (live + `out/` build). This file records **current** `public/.htaccess` + `src/app/robots.ts` behaviour and the intended policy for search vs AI retrieval. Do not block legitimate retrieval crawlers.

## 1. Current robots.txt (src/app/robots.ts:5)
```
User-Agent: *
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /checkout
Disallow: /payment
Disallow: /my-products
Disallow: /customer
Disallow: /loading
Disallow: /error
Sitemap: https://aiitzone.com/sitemap.xml
```
- **Public marketing pages** (`/`, `/company/`, `/services/`, `/solutions/`, `/industries/`, `/resources/`, `/case-studies/`, `/contact-us/`, `/about-us/` and child routes) are **Allow: /** for `*` → includes `Googlebot`, `Bingbot`.
- **Private transactional** routes remain blocked as intended.
- **No explicit deny** for `OAI-SearchBot` or `Claude-User`. Wildcard `Allow` applies.

## 2. AI Search vs AI Training — policy separation
- **AI SEARCH DISCOVERY (retrieval):**
  - `OAI-SearchBot` (ChatGPT Search discovery) — **Allowed** by default via `User-Agent: *` `Allow: /`. If the org wants ChatGPT Search citation eligibility, do **not** add `Disallow: /` for `OAI-SearchBot`.
  - `Claude-User` (Anthropic user-directed retrieval, documented as fetching on behalf of a user) — **Allowed** by default. Do not intentionally 301/403 this UA when a user asks Claude to fetch an aiitzone.com URL.
  - `Googlebot` / `Bingbot` — **Allowed** — generative answers (Google AI Overviews, AI Mode, Copilot) depend on indexability.
- **AI TRAINING:**
  - `GPTBot` (OpenAI training) — **Separate decision**. Currently **not explicitly blocked** (inherits `Allow: /`). If legal decides to opt training out while keeping search, add an **explicit** `User-Agent: GPTBot` `Disallow: /` rule **without** touching `OAI-SearchBot`.
  - `ClaudeBot` / `CCBot` (Anthropic training) — same separation. Only block if training opt-out is desired; keep `Claude-User` allowed.
  - **Do not conflate** training and search. Verify UA strings against official docs before adding rules — do not invent `ChatGPTBot`, `AnthropicAI`, etc.

## 3. Hosting / WAF / CDN audit (public/.htaccess:7, production Check)
- `public/.htaccess` handles canonical `www → non-www`, `http → https`, `DirectoryIndex index.html` and static `out/` routing. It **must not** add `Deny from` or `Require` for crawler UAs.
- GoDaddy Apache + `out/` static export: `Options -Indexes`, no `mod_security` rule observed blocking `Googlebot`/`Bingbot` on `https://aiitzone.com/` (200 on homepage, 200 on `/company/`, `/industries/`). **However** live probe 2026-08-27 shows:
  - `GET https://aiitzone.com/services/` → **403**
  - `GET https://aiitzone.com/solutions/` → **403**
  - `GET https://aiitzone.com/company/` → **200**
  - `GET https://aiitzone.com/industries/` → **200**
- Implication: AI retrieval cannot cite 403 URLs → **PHASE 0 blocker**. Hub routes `/services/` and `/solutions/` are critical for commercial intent (software development, ERP, HRMS, AI). Must fix before any GEO/AIO content work.
- Suspected cause: Directory permission or missing `index.html` resolution for those specific hubs on live host, or a host-level bot rule that challenges those paths. The local `out/services/index.html` and `out/solutions/index.html` exist; `public/.htaccess:31-43` already maps both `/services` and `/services/` to `index.html`. Live host may not have the latest `.htaccess` (previous deploy incomplete) or file permissions are 403.

## 4. Recommended robots.txt expansion (do not blindly replace)
When training opt-out is decided, use **explicit** per-UA blocks, keeping search allowed:
```
User-Agent: *
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /checkout
Disallow: /payment
Disallow: /my-products
Disallow: /customer

# Search — keep allowed
User-Agent: Googlebot
Allow: /
User-Agent: Bingbot
Allow: /
User-Agent: OAI-SearchBot
Allow: /
User-Agent: Claude-User
Allow: /

# Training — block only if intended (example)
# User-Agent: GPTBot
# Disallow: /
# User-Agent: ClaudeBot
# Disallow: /

Sitemap: https://aiitzone.com/sitemap.xml
```
- Never `Disallow: /` globally.
- Keep sitemap reference.

## 5. Action list
- [ ] Redeploy latest `out/.htaccess` and verify file perms `644` for `/services/index.html`, `/solutions/index.html` on GoDaddy `public_html`.
- [ ] Re-test `curl -A Googlebot https://aiitzone.com/services/` and `curl -A OAI-SearchBot https://aiitzone.com/services/` — expect `200`, not `403/429/CAPTCHA`.
- [ ] If host uses Cloudflare/WAF, allowlist `Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-User` from JS challenge.
- [ ] Document final training decision (allow vs block `GPTBot`/`ClaudeBot`) and update this file.
- [ ] Re-run weekly AI crawler fetch test and log in `docs/seo/production-audit.md`.


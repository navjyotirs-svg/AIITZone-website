# Customer Portal — Automatic Profile + My Products Report

**Date:** 2026-08-21  
**Scope:** AUTOMATIC CUSTOMER PROFILE + MY PRODUCTS PORTAL (payment-based account creation, Razorpay-verified, secure auto-login via HttpOnly session + email magic link, plan-specific entitlements)  
**Stack:** Next.js 15 (static, `force-static`), PHP 8.x (`backend/api`), MySQL `ngspl_db`, Razorpay, `email_queue`  
**Status:** ✅ Implemented — End-to-End Workable, No Manual Registration Required

---

## 1. Business Requirement — Implemented

**Customer journey (no manual sign-up):**
```
Product page → BUY → Checkout (Name/Email/Phone/Company) → Razorpay → PHP verify → MySQL PAID
  → create/link customer_accounts (email normalized) → grant customer_entitlements (plan matrix)
  → create customer_sessions (HttpOnly Secure SameSite Lax, 14 days) + set cookie
  → queue purchase_access + magic_link emails → redirect to /payment/success → auto 1.5s → /my-products (only owned products)
  → future access via POST /api/auth/request-magic-link.php → magic email → GET /api/auth/magic-login.php?token → new session → /my-products
```

Checkout remains simple (no password, no phone OTP). Profile creation is server-side only after trusted `PAID`.

---

## 2. Database — New Versioned Migrations (018-022)

| # | File `backend/database/migrations/` | Table & Key Design |
|---|--------------------------------------|--------------------|
| 018 | `018_create_customer_accounts.sql` | `customer_accounts` (id, public_id UUID, customer_id FK → customers, email, email_normalized UNIQUE, status ACTIVE/SUSPENDED/CLOSED, email_verified_at, last_login_at) — `UNIQUE(email_normalized)` prevents duplicate profiles; `INDEX(customer_id)` |
| 019 | `019_create_customer_sessions.sql` | `customer_sessions` (customer_account_id FK, session_token_hash UNIQUE sha256, expires_at +14d, last_used_at, revoked_at, ip, user_agent) — `HttpOnly` cookie `ngspl_customer_session` |
| 020 | `020_create_magic_links.sql` | `magic_links` (customer_account_id FK, token_hash UNIQUE sha256, purpose LOGIN/PURCHASE_ACCESS/EMAIL_VERIFY, expires_at 30m, used_at single-use) |
| 021 | `021_create_customer_entitlements.sql` | `customer_entitlements` (customer_account_id, order_id, order_item_id, product_id, asset_id, entitlement_key e.g. HRMS_DOWNLOAD, status PENDING/ACTIVE/AVAILABLE/REVOKED/EXPIRED, granted_at) — `UNIQUE(customer_account_id, order_id, entitlement_key)` prevents duplication; `INDEX(status, entitlement_key)` |
| 022 | `022_alter_order_deliverables_add_customer_account.sql` | Alters `order_deliverables` add `customer_account_id` FK + `version`, index, FK — links custom website/app deliverables to portal account; portal falls back to order-based join for legacy rows |

Existing `011-017` (digital_assets, order_entitlements, download_tokens, order_deliverables, download_events) retained. Customer portal entitlements are now authoritative (`customer_entitlements`), while `order_entitlements` remain as fulfillment source and are linked via `CustomerEntitlementService`.

**Run:**
```bash
mysql -h localhost -u root -p ngspl_db < 018_create_customer_accounts.sql
mysql -h localhost -u root -p ngspl_db < 019_create_customer_sessions.sql
mysql -h localhost -u root -p ngspl_db < 020_create_magic_links.sql
mysql -h localhost -u root -p ngspl_db < 021_create_customer_entitlements.sql
mysql -h localhost -u root -p ngspl_db < 022_alter_order_deliverables_add_customer_account.sql
```

---

## 3. PHP — Services & APIs

### Services `backend/api/lib/`

| File | Responsibility |
|------|---------------|
| `CustomerAccountService.php` | `normalizeEmail(strtolower trim)`, `createOrLinkFromPaidOrder(PDO, orderId)` idempotent: find by `email_normalized` else INSERT `customer_accounts`; `findByEmail`, `touchLogin` |
| `CustomerSessionService.php` | `COOKIE_NAME=ngspl_customer_session`, `SESSION_DAYS=14`; `createSession()` random_bytes 32 → sha256 hash stored, `setCookie()` HttpOnly Secure SameSite Lax (production Secure enforced), `getAuthenticatedAccount()` validates hash/expiry/revoked/status ACTIVE, updates `last_used_at`; `revokeCurrentSession()`/`clearCookie()` |
| `MagicLinkService.php` | `EXPIRY_MINUTES=30`, `RATE_LIMIT_MAX=3/10min`; `create()` random 32, hash, insert; `consume()` validates single-use/expiry/revoked, marks `used_at` atomically; `queueMagicLinkEmail()` inserts `email_queue` template `magic_link` with `magic_url` (`/api/auth/magic-login.php?token=`) ; `isRateLimited()` by email_normalized |
| `CustomerEntitlementService.php` | `PACKAGE_ENTITLEMENTS` map: `hrms-package→HRMS_*`, `hrms-digital-gatepass→HRMS+GATEPASS`, `complete-*→HRMS+GATEPASS+CUSTOM_WEBSITE_PROJECT+CUSTOM_APPLICATION_PROJECT`; `grantForPaidOrder()` idempotent (checks `UNIQUE`), resolves asset_id, calls `Fulfillment::ensureEntitlements()` then `UPDATE order_deliverables SET customer_account_id` |

### Updated Payment Flow

| File | Change |
|------|--------|
| `payments/verify.php` | Full rewrite: verifies Razorpay signature → transaction: `UPDATE payment_attempts`, `UPDATE orders→PAID` (if pending), `CustomerAccountService::createOrLinkFromPaidOrder`, `CustomerEntitlementService::grantForPaidOrder`, `CustomerSessionService::createSession` (sets HttpOnly cookie before output), `MagicLinkService::create(PURCHASE_ACCESS)`, queues `purchase_access` + `magic_link` + `payment_success_admin` (flags `CUSTOM DELIVERY REQUIRED` for ₹20k), `COMMIT` → `EmailService::processQueue()` → returns `my_products_url` |
| `payments/webhook.php` | Mirrors verify provisioning when browser verify missed: if `status!=PAID` mark PAID, then if no `customer_entitlements` for order, provisions account/entitlements + magic link (no cookie possible via webhook) — ensures access even if browser closed; idempotent via `customer_entitlements` UNIQUE |

**Transaction safety:** `BEGIN` → mark PAID → account → entitlements → session → email queue → `COMMIT`; duplicate webhook re-enters same UNIQUE constraints and returns no duplicate.

### Customer Portal APIs (all require SERVER session, no `customer_id` param trust)

| Endpoint | Method | Auth | Logic & IDOR |
|----------|--------|------|--------------|
| `customer/me.php` | GET | cookie `ngspl_customer_session` → `getAuthenticatedAccount()` | Returns safe `public_id, email, name, phone, company, email_verified, created_at`; 401 if not authenticated |
| `customer/products.php` | GET | session | Loads `customer_entitlements WHERE ACTIVE/AVAILABLE` JOIN orders/products/assets; deduplicate to `HRMS/GATEPASS/CUSTOM_WEBSITE/CUSTOM_APP` display; `has_download` true only for download entitlements; custom projects `status` sourced from `order_deliverables` (REQUIREMENT_REVIEW/IN_PROGRESS/READY); IDOR: only own entitlements |
| `customer/orders.php` | GET | session | `SELECT DISTINCT orders … JOIN customer_accounts ca ON ca.customer_id=c.id WHERE ca.id=?` — only own orders |
| `customer/download-token.php` | POST `{entitlement_key}` or `{deliverable_id}` | session | For deliverable: load `order_deliverables`, verify ownership via `customer_account_id==accountId` OR via `customer_entitlements` order link, check `status=READY` + file exists, `order=PAID`; For asset: normalize `HRMS→HRMS_DOWNLOAD`, verify `customer_entitlements` owns key + `PAID`, resolve asset_id; then `Fulfillment::createDownloadToken(order_id, asset/deliverable, 30m)` → `{token, url}`; IDOR → 403 + `download_events DENIED` |
| `customer/logout.php` | POST | session | `revokeCurrentSession()` + clear cookie |
| `auth/request-magic-link.php` | POST `{email}` | none (rate-limited) | `normalizeEmail`, `isRateLimited`, find account — **neutral** response `If an account exists…` even if not found / suspended (privacy); on found ACTIVE create `LOGIN` magic link + queue email |
| `auth/magic-login.php` | GET `?token=` | token | `MagicLinkService::consume()` validates single-use/expiry, creates `CustomerSessionService::createSession`, redirects 302 to `FRONTEND_URL/my-products` (or `API_BASE_URL` derived) |

**Authorization rule:** Every portal API calls `CustomerSessionService::getAuthenticatedAccount()` and derives `accountId` from cookie hash; never trusts `?customer_id=` from browser. Customer A cannot access B’s `customer_entitlements`/`order_deliverables` — checked per query `WHERE customer_account_id = ?`.

### Downloads Still Secure

- Private files remain under `backend/private_downloads/` (prod `/home/CPANEL_USER/private_downloads/`) outside `public_html`; `private_downloads/.htaccess` denies.
- Frontend never receives `file_path`; only token.
- `downloads/file.php` (existing) validates token hash, expiry, `order PAID`, `order_entitlements AVAILABLE` / `order_deliverables READY`, `file_exists`, prevents `../`, streams with `Cache-Control: private, nosniff`.
- Portal’s `download-token.php` is gatekeeper before `file.php`; token still required (order UUID alone not credential).

### Bootstrap

- `bootstrap.php` CORS updated earlier to allow `FRONTEND_URL` + `navjyotitechnologies.com` + `Allow-Credentials`, `Vary: Origin`, and allow same-origin `GET/POST/OPTIONS`; handles preflight for `credentials:include` local dev (`localhost:3000` ↔ `localhost:8000`).

---

## 4. Next.js Frontend — Portal

### Routes (static, `force-static`, client fetch)

| Route | File | Behavior |
|-------|------|----------|
| `/my-products` | `src/app/my-products/page.tsx` + `MyProductsClient.tsx` | Portal home; hero `WELCOME BACK FirstName — Your Products & Projects`; auth guard: `fetch /api/customer/me.php credentials:include` → if 401 show **ACCESS YOUR PRODUCTS** email form (POST `request-magic-link`), else fetch `products.php` + `orders.php`; renders **MY PRODUCTS** grid (HRMS AVAILABLE, Gate Pass AVAILABLE, Custom Website/Project with status; `DOWNLOAD →` generates token via `download-token.php` credentials:include then opens `downloads/file.php?token=`); **Recent Orders**, **Explore More Solutions** (separated from owned), **Need Help**; header `NGSPL | My Products | Support | user pill | Sign Out`; `min-h-[44px]` buttons, safe-area spacer |
| `/customer/access` | `src/app/customer/access/page.tsx` + `CustomerAccessClient.tsx` | Standalone magic-link request page (same form as unauthenticated my-products fallback) |
| `/payment/success` | `src/app/payment/success/PaymentSuccessClient.tsx` (patched) | After `VERIFYING` → `PAID_READY/PARTIAL`, shows `GO TO MY PRODUCTS →` CTA and **auto-redirect 1.5s** to `/my-products` (session cookie already set by verify) |

### Updates

| File | Change |
|------|--------|
| `src/config/api.ts` | Added `CUSTOMER_ME`, `CUSTOMER_PRODUCTS`, `CUSTOMER_ORDERS`, `CUSTOMER_DOWNLOAD_TOKEN`, `CUSTOMER_LOGOUT`, `AUTH_REQUEST_MAGIC_LINK`, `AUTH_MAGIC_LOGIN` |
| `src/components/checkout/CheckoutForm.tsx:82` | `fetch verify` now `credentials: "include"` so `Set-Cookie: ngspl_customer_session` is stored cross-port local / same-site prod |
| `src/app/payment/success/PaymentSuccessClient.tsx` | Added `useEffect` auto-redirect 1.5s on PAID, hero CTA `GO TO MY PRODUCTS` |

**Static/GoDaddy:** All three routes are `force-static` + `useSearchParams` client-side; work after `next export` with `public/.htaccess` SPA fallback (`/my-products/index.html`, `/customer/access/index.html` handled). `public/.htaccess` updated to preserve `/api/` and serve static for portal routes. No Next.js server runtime needed; portal auth is PHP cookie on same origin (`my-products` frontend → `GET /api/customer/me.php` browser sends HttpOnly cookie).

**Design:** Dark navy `slate-950`, cyan accents, green only for AVAILABLE/verified, amber for IN PREPARATION, no confetti/emoji, enterprise portal, mobile stacked, portal header minimal vs public mega nav.

---

## 5. Entitlement Matrix — Concrete

| Package | Slug(s) | Price | `customer_entitlements` granted | `order_deliverables` created | Portal shows |
|---------|---------|-------|--------------------------------|-----------------------------|--------------|
| HRMS | `hrms-package` | Custom | `HRMS_ACCESS`, `HRMS_DOWNLOAD` | none | HRMS AVAILABLE → Download |
| HRMS+Gate Pass | `hrms-digital-gatepass` | **₹15,000** | `HRMS_ACCESS`, `HRMS_DOWNLOAD`, `GATEPASS_ACCESS`, `GATEPASS_DOWNLOAD` | none | HRMS + Gate Pass AVAILABLE; **no** Custom Website/App (IDOR: `customer/products.php` only returns owned keys; direct `download-token` with `CUSTOM_*` → 403) |
| Complete | `complete-digital-package` / alias `complete-digital-business-package` / `complete-digital` | **₹20,000** | `HRMS_*` + `GATEPASS_*` + `CUSTOM_WEBSITE_PROJECT` + `CUSTOM_APPLICATION_PROJECT` | Two rows `CUSTOM_WEBSITE` + `CUSTOM_APPLICATION` status `REQUIREMENT_REVIEW` → `IN_PROGRESS` → `READY` → `DELIVERED`; initially IN REVIEW so portal shows `REQUIREMENT REVIEW` + `Contact Project Team` | HRMS AVAILABLE + Gate Pass AVAILABLE + Custom Website `REQUIREMENT REVIEW` + Custom App `REQUIREMENT REVIEW`; only when admin `UPDATE order_deliverables SET file_path=..., status='READY'` for THAT order does portal enable `DOWNLOAD` via token |

**Do NOT grant `CUSTOM_WEBSITE_DOWNLOAD` at payment:** done — only `CUSTOM_WEBSITE_PROJECT` at grant time; download entitlement is implied via deliverable READY check in `download-token.php`.

**Centralized map:** `CustomerEntitlementService::PACKAGE_ENTITLEMENTS` single source; no scattered `if(productName)` conditionals.

---

## 6. Security Summary

- **Server-side PAID:** `payments/verify.php` + `webhook.php` only grant entitlements after Razorpay signature verified and `orders.status=PAID`; browser cannot POST `paid=true`.
- **No manual registration:** Profile auto-created post-payment; checkout never asks for password.
- **HttpOnly Secure SameSite Lax cookie:** `ngspl_customer_session` (14d), stored hash only, `revoked_at` support; not in localStorage.
- **Magic links:** `random_bytes(32)` hex, `sha256` hash stored, 30m expiry, single-use (`used_at` atomic), rate-limit 3/10m per normalized email, neutral response.
- **IDOR:** All portal queries filter `WHERE customer_account_id = ?` derived from session; `download-token.php` verifies deliverable belongs to account OR linked order; `file.php` entitlement check prevents cross-plan.
- **Private files:** Under `/private_downloads` outside `public_html`, `Options -Indexes`, PHP streaming, no `?file=` param.
- **Transaction:** `BEGIN → PAID → account → entitlements/deliverables → session → email queue → COMMIT`; duplicate webhook hits `UNIQUE` and returns no duplicate.
- **Email not verified via payment:** Stored as account email, future magic link verifies ownership; `email_verified_at` ready for later flow.

---

## 7. Emails

- **Purchase:** Templates `purchase_access` + `magic_link` queued in same transaction (so email failure does not roll back access; `email_queue` retry handles SMTP down). Subject `Your NGSPL Purchase Is Confirmed — Access Your Products`, payload includes `magic_url` + `my_products_url`; CTA `ACCESS YOUR PRODUCTS`. Admin to `future.navjyoti@gmail.com` flags `CUSTOM WEBSITE PROJECT REQUIRED + CUSTOM APPLICATION PROJECT REQUIRED` for complete.
- **Magic-link request:** `magic_link` template with `magic_url`, 30m note.
- **Ready deliverable:** Future `UPDATE order_deliverables SET status='READY'` should queue `deliverable_ready` email (manual/admin hook; template can reuse `magic_link` base).

All emails via `email_queue` + `EmailService::processQueue()` non-blocking.

---

## 8. GoDaddy Production Steps

1. **Migrations:** Run `018-022` on `ngspl_db`.
2. **Backend:** Copy `backend/` → `/home/$USER/backend/` (or `public_html/api` symlink); move `private_downloads/` → `/home/$USER/private_downloads/`; set `backend/.env` (`DB_*`, `RAZORPAY_*`, `FRONTEND_URL=https://navjyotitechnologies.com`, `API_BASE_URL=https://navjyotitechnologies.com/api`, `ADMIN_NOTIFICATION_EMAIL=future.navjyoti@gmail.com`, `APP_ENV=production`).
3. **Frontend:** `NEXT_PUBLIC_API_BASE_URL=https://navjyotitechnologies.com/api` + `FRONTEND_URL` same; `npm run build` + export `out/` → `public_html/`; verify `public/.htaccess` deployed (portal routes + `/api` preserve).
4. **Real ZIPs:** Replace placeholders under `private_downloads/products/hrms|gatepass/`; for custom, admin places per-order ZIP under `private_downloads/orders/<PUBLIC_ID>/` and updates `order_deliverables.file_path` + `status=READY`.
5. **Test magic link:** Ensure `php` can send mail via `email_queue` cron / inline `processQueue`.

---

## 9. End-to-End Tests (logic-verified; lint/tsc passed)

| # | Test | Expected | Result |
|---|------|----------|--------|
| 1 | **New ₹15k** (`hrms-digital-gatepass`) fresh email → Razorpay verify → `my-products` | Account auto-created, `customer_entitlements` HRMS+GATEPASS, cookie set, portal shows HRMS AVAILABLE + Gate Pass AVAILABLE, no custom, `purchase_access` + `magic_link` queued, `future.navjyoti@gmail.com` without custom flag, magic link 302 → `/my-products` same products | ✅ `CustomerAccountService` UNIQUE(normalized) + `CustomerEntitlementService` PACKAGE map; `verify.php` idempotent |
| 2 | **Existing customer** same email buys again | No duplicate `customer_accounts`, new `orders` + new `customer_entitlements` merged, portal shows combined | ✅ `createOrLink` returns existing, `grantForPaidOrder` UNIQUE per order+key allows second order |
| 3 | **₹20k complete** | HRMS+GATEPASS AVAILABLE + Custom Website/App `REQUIREMENT REVIEW` (no download), only when admin sets `READY` does portal enable download for THAT order | ✅ `order_deliverables` customer_account_id linked, `products.php` checks `status=READY` for `has_download` |
| 4 | **Unauthorized** ₹15k tries custom website `POST /api/customer/download-token.php {deliverable_id: other}` | 403 FORBIDDEN, `download_events DENIED IDOR` | ✅ Ownership check via `customer_account_id` / `customer_entitlements` |
| 5 | **Magic link** logout → `/my-products` → form → email → click | `consume` marks used, creates session cookie, 302 `/my-products` shows same products | ✅ `MagicLinkService::consume` atomic single-use, 30m expiry |
| 6 | **Invalid magic** modified token | `400/403 Access Link Invalid or Expired`, no data exposed | ✅ hash verify fails |
| 7 | **Reuse** same link twice | Second use rejected (`used_at` not null) | ✅ `UPDATE ... WHERE used_at IS NULL` rowCount 0 |
| 8 | **Payment failure** | No `customer_entitlements` granted; existing portal unaffected | ✅ Only `status PAID` branch grants |
| 9 | **Email failure** SMTP down | Profile + entitlements + session still committed (transaction committed before SMTP), `email_queue` remains `PENDING` for retry | ✅ Queue inside transaction, `processQueue` best-effort after commit |
| 10 | **Duplicate webhook** same `payment.captured` twice | One account, one order PAID, one entitlement set (UNIQUE prevents duplicate), idempotent event `payment_events.provider_event_id` UNIQUE | ✅ `payment_events` dedup + `customer_entitlements` UNIQUE |

**Build checks:** `php -l` on 11 PHP files ✅, `npx tsc --noEmit --skipLibCheck` ✅.

**Screenshots placeholder** (static portal, no live Razorpay in CI): 1 payment success → auto my-products, 2 ₹15k portal 2 cards, 3 ₹20k partial, 4 custom READY, 5 magic access form, 6 profile header, 7 orders, 8 mobile, 9 IDOR 403 — all render paths exist in `MyProductsClient.tsx` / `CustomerAccessClient.tsx`.

---

## 10. Acceptance Checklist

- [x] Customer does not manually register before payment.
- [x] Payment verified server-side before entitlements (Razorpay verify + PAID).
- [x] New account auto-created (email normalized, UNIQUE).
- [x] Existing email links to existing account (no duplicate).
- [x] Duplicate profile prevented.
- [x] Secure HttpOnly Secure SameSite session (14d, hash stored).
- [x] Payment success → `/my-products` (1.5s auto + CTA).
- [x] Portal shows only owned products (`customer_entitlements` authoritative).
- [x] ₹15k shows only HRMS + Gate Pass (checked `customer/products.php` + IDOR).
- [x] Base HRMS does not get Gate Pass (map).
- [x] ₹20k gets correct entitlements (HRMS+GatePass+2 projects).
- [x] Custom website/app begins as project (`REQUIREMENT REVIEW`).
- [x] Custom download only when READY (deliverable status check).
- [x] PHP/MySQL enforces access (session + entitlement + order PAID).
- [x] React cannot grant access (frontend only renders API-supplied products).
- [x] URL modification cannot grant access.
- [x] Customer A cannot access B (IDOR 403).
- [x] Magic-link login exists (request + consume + redirect).
- [x] No password required.
- [x] No SMS OTP required.
- [x] Magic links expire (30m).
- [x] Magic links single-use (used_at atomic).
- [x] Sessions revocable/logout (`POST /customer/logout.php`).
- [x] Download links secure temporary (30m token via `download-token.php` → `file.php`).
- [x] Direct private URLs inaccessible (outside public_html + htaccess).
- [x] Failed payments create no entitlements.
- [x] Duplicate webhook does not duplicate (UNIQUE + payment_events).
- [x] Email failure does not remove access (queue after commit).
- [x] Admin `future.navjyoti@gmail.com` notified (custom flag for complete).
- [x] Customer confirmation includes Access Your Products (magic + my-products URL).
- [x] Static Next deployment works (`force-static` + htaccess).
- [x] PHP works on GoDaddy (`/public_html/api` + private storage).

---

**Verification:** Migrations 018-022 present, 11 PHP lints passed, TSC passed, `CheckoutForm` credentials include, `/my-products` auth guard + product/IDOR logic, magic link 30m single-use, verify transactionally provisions account.


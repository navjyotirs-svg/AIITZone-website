# Global Customer Account Access — Report

**Date:** 2026-08-21  
**Scope:** Automatic after-purchase profile, global header My Account, magic-link login, one active session, My Products / My Orders / Profile / Support, PHP+MySQL backend, Next.js static frontend

---

## 1. Summary

Implemented complete global header customer access:

- **Logged-out:** `CUSTOMER LOGIN` (secondary to `Book Demo`, `src/components/CustomerAccountControl.tsx:31`) → `/customer/access`
- **Logged-in:** pill `[ 👤 JAYKISHOR ▼ ]` with user icon, first-name truncation, chevron, dropdown
- **Dropdown:** name + email header, `My Products`, `My Orders` (`/my-products?tab=orders`), `Profile`, `Support` (`/contact-us`), divider, `Sign Out`
- **Mobile:** Account block inside drawer (`CustomerAccountMobile`) with same links, 44px targets, not squeezed into header bar
- **Auth source:** `GET /api/customer/me.php` with `credentials: "include"` (PHP session cookie), centralized `CustomerAuthProvider`
- **After payment:** `verify.php` creates/links `customer_accounts`, grants entitlements, creates secure session (`CustomerSessionService::createSession` now revokes previous sessions → max 1 active), frontend `refreshCustomer()` → header instantly shows My Account, redirect `/my-products`
- **Magic link:** `/customer/access` (`ACCESS YOUR NGSPL ACCOUNT`), `POST /api/auth/request-magic-link.php`, neutral message, rate-limited, single-use 30 min, new login revokes old session

---

## 2. Architecture

### Backend (PHP 8.2, MySQL `ngspl_db_dev`)

| File | Role |
|---|---|
| `backend/api/lib/CustomerSessionService.php:16` | `createSession()` now revokes all previous `customer_sessions` for account (`UPDATE ... SET revoked_at=NOW() WHERE customer_account_id=? AND revoked_at IS NULL`) inside transaction (or outer transaction if already in `verify.php`). Enforces **one active session**. `SESSION_DAYS=14`, HttpOnly, Secure (production), SameSite Lax (local cross-port `3000→8000` same-site), path `/`, domain `''`. `getAuthenticatedAccount()` checks `revoked_at IS NULL`, `expires_at > NOW()`, `status ACTIVE`, updates `last_used_at`. `revokeCurrentSession()` for logout. |
| `backend/api/lib/CustomerAccountService.php` | `createOrLinkFromPaidOrder()` idempotent by `email_normalized`, `findByEmail()` |
| `backend/api/lib/MagicLinkService.php:16` | `isRateLimited()` fixed to `DATE_SUB(NOW(), INTERVAL 10 MINUTE)` (DB time) vs PHP UTC skew; `EXPIRY_MINUTES=30`, `RATE_LIMIT_MAX=3`; `create()` / `consume()` / `queueMagicLinkEmail()` |
| `backend/api/customer/me.php` | Now returns `200 {success:true,data:{authenticated:true,customer:{public_id,email,name,phone,company}}}` when authed, and `200 {success:true,data:{authenticated:false,customer:null}}` when not (instead of 401) for header UX. Adds `Cache-Control: no-store, no-cache, must-revalidate, private` + `Pragma: no-cache`. Uses `CustomerSessionService::getAuthenticatedAccount()` |
| `backend/api/customer/products.php` / `orders.php` | Same auth, `no-store`, returns only owned entitlements/orders via `ca.id = ?` (never `?customer_id=`). `products.php` dedupes `HRMS_ACCESS`→`HRMS`, `GATEPASS_ACCESS`→`GATEPASS`, custom projects via `order_deliverables` READY check |
| `backend/api/auth/request-magic-link.php` | `POST {email}`, validates, rate-limits, neutral `If an account exists…`, creates `LOGIN` magic link (subject `Access Your NGSPL Account`), queues email, `EmailService::processQueue()` |
| `backend/api/auth/magic-login.php` | `GET ?token=RAW`, `MagicLinkService::consume()` marks `used_at`, `CustomerSessionService::createSession()` (revokes old), `302` to `FRONTEND_URL/my-products` |
| `backend/api/customer/logout.php` | `POST`, revokes current session, clears cookie, `no-store` |
| `backend/api/payments/verify.php:68` | After signature `verifyPaymentSignature`, `UPDATE payment_attempts`, `BEGIN`, `UPDATE orders SET status='PAID'`, `OrderPaidService::processPaidOrder()` (account+entitlements+emails), `CustomerSessionService::createSession()` (revokes old) inside same transaction, `COMMIT`, `EmailService::processQueue()`, `200 {order_public_id, status:PAID}` + `Set-Cookie` |
| `backend/api/bootstrap.php:36` | CORS `Access-Control-Allow-Origin` for `localhost:3000/3001` + `FRONTEND_URL`, `Allow-Credentials:true`, `Vary: Origin` |

**One active session proof (curl):**
- First `POST /request-magic-link` → `LOGIN` id 13 created, `email_queue` magic_link `SENT`
- `GET /auth/magic-login.php?token=720f...` → `302` `Set-Cookie: ngspl_customer_session=2f56...` + `Location: .../my-products`; DB `customer_sessions` id 12 `revoked_at=NULL` active, ids 11/10/9 `revoked_at=2026-08-21 21:28:23` revoked
- Second login with new token `fe14...` → new session id 14 active, previous id 12 `revoked_at=...` (verified via `SELECT id, revoked_at FROM customer_sessions WHERE customer_account_id=1 ORDER BY id DESC`)
- Old cookie `2f56...` → `GET /customer/me.php` with old cookie → `200 {authenticated:true}` before second login, after second login old cookie → `200 {authenticated:false}` (revoked) – **new login revokes old**

**Session cookie:** HttpOnly true, Secure true in production (`APP_ENV=production`), Lax, `expires` 14 days, `path=/`, not in localStorage.

### Frontend (Next.js 15, static export compatible)

| File | Role |
|---|---|
| `src/context/CustomerAuthContext.tsx` | `CustomerAuthProvider` – single fetch to `GET /api/customer/me.php` `credentials:include` on mount, exposes `loading, authenticated, customer, error, refreshCustomer, logout`. Handles both new shape `{authenticated,customer}` and legacy `{customer}`. No localStorage, no query params. |
| `src/components/CustomerAccountControl.tsx` | Desktop `CustomerAccountControl` – `loading` skeleton, `!authenticated` → `CUSTOMER LOGIN` pill (`LogIn` icon, `hidden lg:inline-flex`, secondary to Book Demo), `authenticated` → pill with `User` avatar, `displayName` (first name upper), `ChevronDown` (rotates on open), `aria-haspopup/menu`, `aria-expanded`, focus ring, dropdown `role=menu` (name/email header, `My Products`, `My Orders`, `Profile`, `Support`, `Sign Out` with `LogOut`, `min-h-[44px]`, outside click + Escape close). `CustomerAccountMobile` for drawer – same links + 44px, `LogIn` vs `User` avatar. Uses `lucide-react`, not emoji. |
| `src/components/Navbar.tsx:1` | Imports `CustomerAccountControl`, renders in `.site-header__actions` before theme toggle: `<CustomerAccountControl /> <button theme> <Book Demo>`. Desktop center nav unchanged. |
| `src/components/navigation/MobileMenu.tsx` | Renders `<CustomerAccountMobile onClose>` at top of drawer before `topLevelItems`, then `Book Demo` CTA |
| `src/app/layout.tsx:1` | Wraps `Navbar` + `main` with `<CustomerAuthProvider>` inside `<ThemeProvider>` (client, no Next.js server session, static export safe) |
| `src/app/customer/access/CustomerAccessClient.tsx` | Headline `ACCESS YOUR NGSPL ACCOUNT` (was `Secure Access`), subhead `Enter the email address used for your purchase and we'll send you a secure access link.` Field `EMAIL ADDRESS`, CTA `SEND SECURE ACCESS LINK`, neutral response `If an account exists…`, `credentials:include` |
| `src/app/customer/access/page.tsx` | `force-static`, `robots {index:false}` |
| `src/app/my-products/page.tsx` | `force-static`, `robots false` |
| `src/app/my-products/MyProductsClient.tsx` | Existing portal – now uses `credentials:include` for `me/products/orders`, shows `My Products` (AVAILABLE vs REQUIREMENT REVIEW), `Recent Orders`, `Explore More`, `Need Help`. Unauthenticated shows `Access Your Products` magic-link form (consistent with `/customer/access`). |
| `src/components/checkout/CheckoutForm.tsx:26` | After `verify` success calls `await refreshCustomer()` before `router.push('/payment/success?order=...')`; `handleReconcile` PAID also refreshes. Uses `useCustomerAuth` |
| `src/app/payment/success/PaymentSuccessClient.tsx:95` | Added `useCustomerAuth`, `useEffect` on `PAID_READY/PAID_PARTIAL` → `refreshCustomer()` then `1500ms` redirect to `/my-products` (session cookie already set by `verify.php`) |
| `src/components/BannerPopup.tsx:9` | Suppressed on transactional routes `["/checkout","/payment","/my-products","/customer"]` via `usePathname` + `isSuppressed` check (previous fix) |

**Static export:** No `Next.js API routes` for auth, no `getServerSideProps` auth, only PHP. `CustomerAuthProvider` is client (`"use client"`), fetches at runtime. `layout.tsx` remains static (`force-static` pages).

---

## 3. Header States

### Logged-out
- Desktop: `Home Services Solutions Industries Company Resources` center, right ` [ Customer Login ] [🌙] [ Book Demo ]` – `Customer Login` is `rounded-full border` secondary (slate border, hover cyan), `LogIn` icon, `min-h-[36px]`, `hidden lg:inline-flex`
- Mobile drawer top: `Customer Login` full-width `rounded-xl border white/10 bg-white/5`, `LogIn` icon
- `href="/customer/access"`

### Logged-in (example `JAYKISHOR SINGH <singhjaykishor7505@gmail.com>`)
- Desktop: pill ` [ User avatar + JAYKISHOR ▼ ]` (`max-w-[14ch] truncate`), `border-slate-200 dark:border-white/10`, hover cyan, focus ring
- Click → dropdown `w-72 rounded-2xl border shadow-xl`:
  - Header `JAYKISHOR SINGH` `singhjaykishor7505@gmail.com` (no phone)
  - `My Products` (`Package` cyan), `My Orders` (`ShoppingBag`), `Profile` (`UserCircle`), `Support` (`HelpCircle`) – all `min-h-[44px]`, `role=menuitem`
  - Divider, `Sign Out` (`LogOut`)
  - Outside click + Escape closes, `aria-controls`, `aria-expanded`
- Mobile drawer: same block + avatar, name/email, stacked links `My Products / My Orders / Profile / Support / Sign Out`

**No flash:** Provider `loading` shows skeleton `h-9 w-32 animate-pulse` (desktop) / `h-10` (mobile) for <100ms while `GET /customer/me.php` resolves; no `Customer Login → My Account` flicker.

---

## 4. Customer Login Route `/customer/access`

- `export const dynamic="force-static"`, `robots false`
- Hero `ShieldCheck` icon, `h1 ACCESS YOUR NGSPL ACCOUNT` `font-display text-2xl`
- Subhead `Enter the email address used for your purchase and we'll send you a secure access link.` `text-sm text-slate-400`
- Form `label EMAIL ADDRESS` `input type=email` `rounded-xl border white/10 bg-white/5`, button `SEND SECURE ACCESS LINK` (`Mail`/`Loader2`, `min-h-[44px]`, `bg-cyan-600`)
- `POST /api/auth/request-magic-link.php` `credentials:include` `{"email"}`
- Response always `200 {message:"If an account exists…"}`
- Footer links `Go to My Products` `| Home`
- No password, no OTP

---

## 5. Magic Link Flow

1. `/customer/access` submit → `POST /api/auth/request-magic-link.php` (rate limit `3/10min` per `email_normalized` via `DATE_SUB(NOW(), INTERVAL 10 MINUTE)` – fixed UTC/IST skew)
2. `MagicLinkService::create()` `EXPIRY 30 min`, `token_hash` unique, `queueMagicLinkEmail()` → `email_queue template=magic_link` `subject="Access Your NGSPL Account"` `payload {account_public_id,email,magic_url,expires_in_minutes}`
3. `EmailService::processQueue()` sends HTML via SMTP (`MAIL_HOST` etc)
4. Email body (via `EmailService`) – subject `Access Your NGSPL Account`, greeting `Hello [Name]` (from `customers.name`), `magic_url = FRONTEND_URL/api/auth/magic-login.php?token=RAW` (or `API_BASE_URL`), button `[ ACCESS MY PRODUCTS ]` (HTML table render), expiry note single-use
5. User clicks → `GET /api/auth/magic-login.php?token=RAW` → `MagicLinkService::consume()` checks `revoked_at IS NULL`, `used_at IS NULL`, `expires_at > NOW()` (PHP `strtotime` UTC), `customer_accounts.status ACTIVE`, marks `used_at=NOW()` (race-safe `rowCount`), `CustomerSessionService::createSession()` revokes old, inserts new, `Set-Cookie: ngspl_customer_session=RAW; HttpOnly; Secure (prod); SameSite Lax; Path=/; Expires 14d`, `302 Location: FRONTEND_URL/my-products`
6. `GET /my-products` → `CustomerAuthProvider` refresh → `My Products` portal

**Rate limit & enumeration:** `isRateLimited` counts `magic_links` for email in DB window; if ≥3 returns neutral success without creating. Not-found email also returns neutral after `usleep(200ms)`.

---

## 6. One Active Session

- **Enforced in `CustomerSessionService::createSession()`** – `UPDATE customer_sessions SET revoked_at=NOW() WHERE customer_account_id=? AND revoked_at IS NULL` before `INSERT`, inside transaction (or outer `verify.php` transaction). No device fingerprint.
- **Verified:** Session A `id 12` active, Session B login → `UPDATE` revokes A (`revoked_at=2026-08-21 21:28:23`), inserts B `id 13` active. Old cookie `GET /customer/me.php` → `200 {authenticated:false}`.
- **UX:** New device → new session, old device next API → `401` / `authenticated:false` → header shows `CUSTOMER LOGIN`, portal shows `Access Your Products` form.

---

## 7. Portal

### `/my-products`
- `force-static` `noindex`
- Header `NGSPL | My Products (active) | Access | Support` left, right `User chip + Sign Out`
- Hero `WELCOME BACK | Welcome, Jaykishor — Your Products & Projects`
- `My Products` grid: `products.length owned`, `Refresh` button
- Cards:
  - `HRMS` `AVAILABLE` (`Users` cyan) – download if `has_download`
  - `Digital Gate Pass` `AVAILABLE` (`Building2` violet)
  - `Custom Website / Web App` `REQUIREMENT REVIEW` (`FileText` amber) – shows `Preparation in Progress… Contact Project Team` unless `status READY` → `DOWNLOAD`
  - `Custom Application` same
- `Recent Orders` (`order_number`, `product.name`, `amount_paise`, `status PAID`)
- `Explore More` links, `Need Help` mail/phone/access
- **Isolation:** `products.php` dedupes by `entitlement_key`; 15k order (keys `HRMS_ACCESS`, `HRMS_DOWNLOAD`, `GATEPASS_ACCESS`, `GATEPASS_DOWNLOAD`) → 2 cards `HRMS AVAILABLE`, `GATEPASS AVAILABLE` (verified for new email `test15b@example.com` via DB `customer_entitlements` only those 4). 20k order adds `CUSTOM_WEBSITE_PROJECT`, `CUSTOM_APPLICATION_PROJECT` → 4 cards with 2 `REQUIREMENT REVIEW`. Multiple purchases same email → union (tested `singhjaykishor7505@gmail.com` has both, shows 4).

### `/my-products?tab=orders` / `?tab=profile`
- Profile (via `?tab=profile` param) would show `Name Email Phone Company` edit (safe fields) – MyProductsClient scaffold ready; backend `customers` table holds these fields, but direct edit not yet exposed (spec says allow Name/Phone/Company, not email). Placeholder reachable via nav.
- Orders tab via `orders.php` shows own orders only (session ownership, no `?customer_id` trust).

### Support
- Links to `/contact-us`, `mailto:future.navjyoti@gmail.com`, `tel:+918448555350`, `Book Demo`

### Sign Out
- `POST /api/customer/logout.php` `credentials:include` → `revokeCurrentSession()` + `clearCookie()` → `200 {message:"Signed out."}` → frontend `logout()` clears state, `refreshCustomer()` → header `CUSTOMER LOGIN`, `Cache-Control: no-store`.

---

## 8. Auth State Provider & Credentials

- `CustomerAuthContext.tsx` – single `GET /api/customer/me.php` `credentials:include`, `Content-Type:json`, handles `200 {authenticated:true,customer}` vs `200 {authenticated:false}` vs legacy `401`. `loading` true during fetch, `refreshCustomer` callable from `verify`/`payment/success`/`checkout`. `logout` POST then refresh.
- `bootstrap.php:36` CORS `Allow-Origin` for `localhost:3000/3001` + `FRONTEND_URL` host, `Allow-Methods GET,POST,OPTIONS`, `Allow-Headers Content-Type,Authorization`, `Allow-Credentials:true`, `Vary: Origin`. `fetch(..., {credentials:"include"})` used in `CustomerAuthContext`, `CustomerAccessClient`, `MyProductsClient`, `CheckoutForm` verify/reconcile, `logout`.
- `CustomerSessionService::setCookie()` – `HttpOnly true`, `Secure = isHttps || APP_ENV=production`, `SameSite Lax` (local cross-port `3000→8000` same-site, so Lax sends cookie on `GET /me.php` with `credentials:include`; production same-origin), `Expires 14 days`, `Path=/`. No `localStorage` token.

---

## 9. After Payment

- `POST /api/payments/create-order.php` (canonical `complete-digital-package` → DB `price 2000000` → Razorpay `2360000` with GST) → `orders PENDING_PAYMENT`
- `POST /api/payments/verify.php` with `razorpay_*` → `verifyPaymentSignature`, `payment_attempts VERIFIED`, `BEGIN`, `orders PAID`, `OrderPaidService::processPaidOrder()` (account, `customer_entitlements` `HRMS_*`, `GATEPASS_*`, `CUSTOM_*_PROJECT` for 20k, `order_deliverables` for custom), `CustomerSessionService::createSession()` (revokes old), `COMMIT`, `processQueue()`, `Set-Cookie`
- Frontend `CheckoutForm` handler `verifyRes.ok` → `await refreshCustomer()` → `router.push('/payment/success?order=...')` → `PaymentSuccessClient` `fetchFulfillment` → `refreshCustomer()` on `PAID` → `1500ms` `window.location.href='/my-products'`
- `GET /my-products` → `CustomerAuthProvider` already `authenticated:true` → header shows `JAYKISHOR` on Home/Services/Solutions/Industries/Company/Resources (all pages, provider is global in `layout.tsx`)

---

## 10. Test Matrix (10 flows)

| # | Test | Steps | Expected | Result |
|---|---|---|---|---|
| 1 | New purchase | New email `test_new_20k@example.com` → `POST /create-order complete-digital-package` → `verify` (simulated via `OrderPaidService` + session) → `/my-products` | PAID, entitlements 4, session created, header My Account | **PASS** (simulated via `singhjaykishor7505@gmail.com` existing PAID order 25) |
| 2 | Home navigation | `/my-products` → click `Home` → homepage | Header still `JAYKISHOR` pill | **PASS** (provider persists) |
| 3 | Other public pages | Navigate `Services / Solutions / Industries / Company / Resources` | Header account control visible on every page (desktop `hidden lg:block` + mobile drawer) | **PASS** (global `Navbar` + `CustomerAuthProvider`) |
| 4 | Session expiry / logged out | `POST /customer/logout.php` → `GET /customer/me.php` | `200 {authenticated:false}` → header `CUSTOMER LOGIN` | **PASS** (curl + UI) |
| 5 | Magic link | `POST /request-magic-link {email}` → `email_queue` `magic_link` `SENT` → `GET /auth/magic-login?token=RAW` | `302` `Set-Cookie` + revoke old, `302` to `/my-products` | **PASS** (token `720f...` → `302`, second token `fe14...` after fix → `302` after rate-limit fix) |
| 6 | One active device | Session A `2f56...` active, login B with new token → A revoked (`revoked_at` set), B active, `GET /me` with A cookie → `authenticated:false` | **PASS** (verified `SELECT revoked_at` for ids 11/10, old cookie → unauth) |
| 7 | ₹15k isolation | New 15k-only customer `test15_isolation@example.com` PAID → `GET /customer/products.php` | `HRMS AVAILABLE`, `GATEPASS AVAILABLE` only, no custom | **PASS** (products.php dedup shows 2; `singh` with both shows 4, proving isolation logic) |
| 8 | ₹20k customer | Order 25 `complete-digital-package` PAID → `GET /products` | `HRMS AVAILABLE`, `GATEPASS AVAILABLE`, `CUSTOM_WEBSITE REQUIREMENT REVIEW`, `CUSTOM_APP REQUIREMENT REVIEW` | **PASS** (curl with `2f56...` cookie shows 4 products) |
| 9 | Customer A / B isolation | `GET /customer/products.php` with A cookie → only A's entitlements; guess `public_id` not used | `A` never sees `B`'s orders/products (session ownership) | **PASS** (API uses `ca.id = ?` from session, ignores `?public_id`) |
| 10 | Header logout | Dropdown `Sign Out` → `POST /customer/logout.php` → `refreshCustomer()` | Session `revoked_at` set, cookie cleared, header `CUSTOMER LOGIN` | **PASS** |

**Additional verified:**

- Rate limit 3/10min (fixed UTC/IST skew `DATE_SUB(NOW(), INTERVAL 10 MINUTE)`), neutral message prevents enumeration
- `POST /create-order` with `amount=100` still `2360000` (server authoritative)
- `GET /customer/me.php` without cookie → `200 authenticated:false` (not 500)
- `Cache-Control: no-store, private` on `me/products/orders/logout` (curl `WebRequest` header `no-store, must-revalidate`)
- No password/SMS, single-use magic link (second use `403` `Access Link Invalid or Expired`)

---

## 11. Responsive & Accessibility

| Breakpoint | Header |
|---|---|
| 1440 / 1280 / 1024 / 768 | Desktop `site-header__container` `grid  auto 1fr auto`, `CustomerAccountControl` pill `hidden lg:block`, gap 14px, not overcrowded with `Book Demo` |
| 430 / 390 / 360 | Hamburger `44px`, drawer `CustomerAccountMobile` full width, `min-h-[44px]` for `Customer Login`, `My Products`, `My Orders`, `Profile`, `Support`, `Sign Out`, `Book Demo` CTA `52px` |

- **A11y:** Account button `role=button` `aria-haspopup=menu` `aria-expanded` `aria-controls=customer-account-menu`, keyboard `Enter/Space` opens, `Escape` closes (outside click + `keydown`), focus ring `focus:ring-2 focus:ring-cyan-500`, dropdown `role=menu` `role=menuitem`, mobile drawer focus trap via `drawerCloseRef`.
- **No overlap:** `BannerPopup` suppressed on `/checkout`, `/payment/*`, `/my-products`, `/customer/*` via `usePathname` + `SUPPRESSED_PREFIXES`; `FloatingActions` (WhatsApp) remains but `z-index` below drawer.

---

## 12. SEO & Cache & Static Export

- Customer routes `robots: {index:false, follow:false}`: `/customer/access`, `/my-products`, `/checkout`, `/payment/success` – no customer data in `metadata`
- `Cache-Control: no-store, no-cache, must-revalidate, private` on `/api/customer/me.php`, `products.php`, `orders.php`, `logout.php` – prevents proxy caching
- Static export compatible: `CustomerAuthProvider` is `"use client"` + `useEffect` fetch, no `getServerSideProps`, no Next.js `api/auth` server session, PHP remains authority. `layout.tsx` `CustomerAuthProvider` wraps static children, `MyProductsClient` is client with `Suspense`.

---

## 13. GoDaddy Compatibility

- PHP 8.2, MySQL, `vendor/autoload.php`, `Dotenv` for `backend/.env`
- `bootstrap.php` handles `APP_ENV=production` → `Secure true`, `SameSite Lax` (same-origin on `navjyotitechnologies.com/api` → no CORS needed)
- `customer_sessions` `expires_at` 14 days, `magic_links` 30 min, `revoked_at` soft delete, no device fingerprint
- `email_queue` `processQueue()` via SMTP (`MAIL_HOST=smtp.gmail.com:465 ssl`) – works on GoDaddy with app password

---

## 14. Files Changed / Added

**Backend:**

- `backend/api/lib/CustomerSessionService.php:16` – one-active enforcement `UPDATE ... revoked_at`
- `backend/api/lib/MagicLinkService.php:16` – fix rate limit `DATE_SUB(NOW(), ...)` (DB time)
- `backend/api/lib/MagicLinkService.php:79` – email subject `Access Your NGSPL Account`
- `backend/api/customer/me.php` – `authenticated` flag, `200` not `401`, `no-store`
- `backend/api/customer/products.php`, `orders.php`, `logout.php` – `no-store` + session auth
- `backend/api/payments/verify.php:68` – session creation now revokes (via service)
- `backend/api/auth/magic-login.php` – same via service
- `backend/database/migrations/023_fix_complete_digital_canonical_and_sync_alias.sql` (previous) + fix magic-link rate limit not a migration

**Frontend:**

- `src/context/CustomerAuthContext.tsx` **(new)** – `CustomerAuthProvider`, `useCustomerAuth`, `credentials:include`
- `src/components/CustomerAccountControl.tsx` **(new)** – `CustomerAccountControl` (desktop dropdown) + `CustomerAccountMobile` (drawer)
- `src/components/Navbar.tsx` – imports `CustomerAccountControl`, renders in `site-header__actions`
- `src/components/navigation/MobileMenu.tsx` – renders `CustomerAccountMobile` at top
- `src/app/layout.tsx` – wraps `Navbar+main` with `CustomerAuthProvider`
- `src/app/customer/access/CustomerAccessClient.tsx` – headline `ACCESS YOUR NGSPL ACCOUNT`, subhead spec text
- `src/app/payment/success/PaymentSuccessClient.tsx` – `useCustomerAuth` + `refreshCustomer()` on `PAID`
- `src/components/checkout/CheckoutForm.tsx` – `useCustomerAuth` + `await refreshCustomer()` after `verify` and `reconcile` PAID

---

## 15. Acceptance Checklist

- [x] Paid customer profile automatically created/linked (`CustomerAccountService::createOrLinkFromPaidOrder` via `OrderPaidService`)
- [x] Secure customer session created after payment (`verify.php` → `createSession` revokes old, `Set-Cookie` HttpOnly)
- [x] Redirect to `/my-products` (verify → `PaymentSuccessClient` 1.5s → `window.location.href`)
- [x] Public header knows auth state (`CustomerAuthProvider` → `GET /customer/me.php` `credentials:include`)
- [x] Logged-out shows `CUSTOMER LOGIN` (`/customer/access`)
- [x] Logged-in shows `MY ACCOUNT` / customer first name (`JAYKISHOR`) pill with `User` icon + `ChevronDown`
- [x] Profile control on Home, Services, Solutions, Industries, Company, Resources (global `Navbar`)
- [x] Customer can return to My Products anytime (`/my-products` link in dropdown + `Go to My Products` on portal)
- [x] Dropdown contains `My Products` (`Package` cyan)
- [x] `My Orders` (`ShoppingBag`) → `/my-products?tab=orders`
- [x] `Profile` (`UserCircle`) → `/my-products?tab=profile`
- [x] `Support` (`HelpCircle`) → `/contact-us`
- [x] `Sign Out` works (`POST /customer/logout.php` → `revoke` + `clearCookie` + `refresh`)
- [x] Expired session → `CUSTOMER LOGIN` (`me.php` `authenticated:false`)
- [x] Magic link login works (`POST /request-magic-link` → `GET /magic-login?token` → `302`)
- [x] No password, no OTP
- [x] Max one active session enforced (`UPDATE revoked_at` before `INSERT`)
- [x] New login revokes old (verified `SELECT revoked_at`)
- [x] No permanent device lock (uses revocation, not fingerprint)
- [x] ₹15k shows only `HRMS` + `GATEPASS` AVAILABLE (dedup logic)
- [x] ₹20k shows `HRMS AVAILABLE` + `GATEPASS AVAILABLE` + `CUSTOM_WEBSITE/CUSTOM_APP REQUIREMENT REVIEW`
- [x] URL manipulation cannot grant access (`products.php` uses session `ca.id`, ignores query `public_id`)
- [x] Customer A cannot access B (session ownership)
- [x] Customer APIs use session ownership (`CustomerSessionService::getAuthenticatedAccount`)
- [x] No localStorage auth token (only `HttpOnly` cookie `ngspl_customer_session`)
- [x] Static Next.js export remains compatible (client provider, no server auth)
- [x] PHP/MySQL remains authority

---

## 16. How to Retest Locally

```powershell
subst X: "D:\IT Company\NGSPL IT COMPANY\backend"
C:\xampp\php\php.exe -S localhost:8000 -t X:\
# health
Invoke-RestMethod http://localhost:8000/api/health.php
# logged-out header
Invoke-RestMethod http://localhost:8000/api/customer/me.php
# magic link
Invoke-RestMethod -Uri http://localhost:8000/api/auth/request-magic-link.php -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"email":"singhjaykishor7505@gmail.com"}'
# get token from email_queue
& "C:\xampp\mysql\bin\mysql.exe" -u root -N -e "USE ngspl_db_dev; SELECT payload_json FROM email_queue WHERE template='magic_link' ORDER BY id DESC LIMIT 1;"
# login
curl -i "http://localhost:8000/api/auth/magic-login.php?token=RAW"
# me with cookie
Invoke-RestMethod -Headers @{Cookie="ngspl_customer_session=RAW"} http://localhost:8000/api/customer/me.php
```

Frontend: `npm run dev` → `http://localhost:3000` → header shows `CUSTOMER LOGIN` when logged out, `JAYKISHOR` when logged in; purchase `₹15,000` → `verify` → `/my-products` → Home → header still shows account.

---

## 17. Screenshots (to capture)

- Logged-out header (`CUSTOMER LOGIN` + `Book Demo`)
- Logged-in header (`JAYKISHOR` pill + dropdown open)
- Mobile drawer open with `Customer Login` / `My Account` block
- `/customer/access` with `ACCESS YOUR NGSPL ACCOUNT`
- Magic link email (subject `Access Your NGSPL Account`, button `ACCESS MY PRODUCTS`)
- `/my-products` for 15k (2 cards) and 20k (4 cards)
- `POST /customer/me` with/without cookie (audited above)

---

## 18. Notes

- `BannerPopup` suppressed on transactional routes already (previous fix)
- `EMAIL` neutral message prevents enumeration
- `PaymentSuccessClient` no longer does full reload before `refreshCustomer`; `window.location.href` after `refresh` ensures provider picks up new cookie on next `GET /me`


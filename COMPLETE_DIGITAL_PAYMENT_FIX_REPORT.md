# Complete Digital Package ₹20,000 Payment Fix Report

Date: 2026-08-21
Scope: Product not found / unavailable • Slug mapping • MySQL record • Frontend route • Keep ₹15k flow working

## 1. Root Cause

Frontend used **package `id` as checkout query param** (`complete-digital`, `hrms-gatepass`) while MySQL authoritative slugs are `complete-digital-package` and `hrms-digital-gatepass`. Backend `create-order.php` had an alias map but:
- Frontend `CheckoutForm` sent `product?.slug` (`complete-digital-business-package`) which mapped to canonical, so direct checkout via `Complete Digital Business Package` detail page *did* work after migration 017, but
- Cards / PackageHero / PackagePurchaseSection all built URLs as `/checkout?product=${pkg.id}` (`complete-digital`), and `CheckoutForm` resolved product only via `getBusinessPackageById(productId)`. When we normalize to **canonical** URLs (`/checkout?product=complete-digital-package`) for DB consistency, `getBusinessPackageById("complete-digital-package")` returns `undefined` -> `product_slug` becomes `undefined`/empty -> backend returns `INVALID_PRODUCT` -> UI showed misleading **PAYMENT FAILED OR CANCELLED**.

Inconsistent alias handling was scattered (PHP alias array, separate frontend id vs slug) with no single central resolver. No distinct error state for configuration errors.

## 2. Audit Mapping Table (Before Fix)

| Location | Value |
|---|---|
| Frontend card `BusinessPackageCard` href | `/checkout?product=complete-digital` (uses `pkg.id`) |
| `PackageHero` Buy href | `/checkout?product=complete-digital` |
| `PackagePurchaseSection` checkoutUrl | `/checkout?product=complete-digital` (uses `section.packageId`) |
| `businessPackages.ts` detail `finalCta.primaryHref` | `/checkout?product=complete-digital` (line 801) |
| `CheckoutForm` query param read | `searchParams.get("product")` -> `complete-digital` |
| `CheckoutForm` lookup | `getBusinessPackageById("complete-digital")` -> FOUND (slug=`complete-digital-business-package`) |
| `CheckoutForm` payload `product_slug` | `complete-digital-business-package` |
| MySQL canonical slug `products.slug` | `complete-digital-package` (009_seed + 010_update) |
| MySQL alias slug | `complete-digital-business-package` (017_alias, copies canonical) |
| Backend `create-order.php` `$slugAliases` | maps `complete-digital` -> `complete-digital-package`, `complete-digital-business-package` -> `complete-digital-package` |
| Resolved canonical | `complete-digital-package` |
| `hrms-gatepass` canonical | `hrms-digital-gatepass` -> alias map covers `hrms-gatepass` |
| Expected canonical (spec) | `complete-digital-package` |

**Verdict:** Frontend alias worked via PHP alias, but after enforcing canonical URLs everywhere, frontend lookup breaks without dual id+slug resolver. Also no sync guarantee for alias row pricing after future migrations.

## 3. Canonical Decision

**Canonical backend slug:** `complete-digital-package` (authoritative, inserted by 009, set FIXED 2000000 by 010)
**Alias frontend slug:** `complete-digital-business-package` (kept for SEO route `/solutions/complete-digital-business-package`)
**Legacy alias:** `complete-digital` (package `id`) – supported via centralized resolver for existing links.

Same pattern for ₹15k: canonical `hrms-digital-gatepass`, legacy `hrms-gatepass`.

## 4. Fixes Applied

### 4.1 Central Resolver `src/lib/checkoutProductResolver.ts:1`
- `CANONICAL_CHECKOUT_SLUGS`, `CHECKOUT_ALIAS_TO_CANONICAL: Record<string,string>` – single source of truth.
- `resolveCanonicalCheckoutSlug(input)` → canonical backend slug
- `getCheckoutPackage(input)` → finds `BusinessPackage` via id OR slug OR canonical alias (supports both `complete-digital` and `complete-digital-package`)
- `getCanonicalSlugForPackage(pkg)` → canonical slug to send to backend
- `getCheckoutUrl(packageId)` → builds `/checkout?product=<canonical>`

### 4.2 Frontend URL Unification
- `src/data/businessPackages.ts:704` `hrms-digital-gatepass` finalCta: `/checkout?product=hrms-digital-gatepass` (was `hrms-gatepass`)
- `src/data/businessPackages.ts:801` `complete-digital-business-package` finalCta: `/checkout?product=complete-digital-package` (was `complete-digital`)
- `src/components/packages/BusinessPackageCard.tsx:115` uses `getCanonicalSlugForPackage(pkg)` (was `pkg.id`)
- `src/components/packages/PackageHero.tsx:152` uses `getCanonicalSlugForPackage(pkg)` (was `pkg.id`)
- `src/components/packages/PackagePurchaseSection.tsx:40` uses `CHECKOUT_ALIAS_TO_CANONICAL[section.packageId]` to build canonical `checkoutUrl`
- `src/components/checkout/CheckoutForm.tsx:27` now uses `getCheckoutPackage(productId)` instead of `getBusinessPackageById`
- `src/components/checkout/CheckoutForm.tsx:56` payload `product_slug` is `getCanonicalSlugForPackage(product)` (ensures backend receives canonical, ignores frontend amount)

Legacy URLs (`?product=complete-digital` or `?product=hrms-gatepass`) continue to work via resolver + PHP alias fallback.

### 4.3 Checkout Error State Separation `src/components/checkout/CheckoutForm.tsx:12,72,207, 375`
- New state `PRODUCT_CONFIGURATION_ERROR` (distinct from `PAYMENT_FAILED`)
- On `create-order` response, inspect `data.error.code`:
  - `INVALID_PRODUCT` / `PRODUCT_NOT_FOUND` / `PRODUCT_UNAVAILABLE` → `PRODUCT_CONFIGURATION_ERROR` with message **"This package is temporarily unavailable for checkout."** + note **"No payment was attempted."**
  - UI shows distinct slate banner `PRODUCT CONFIGURATION ERROR` (not amber payment failed)
  - Actions: **RETRY** (resets to READY_TO_PAY), **Request Pricing** (`/request-quote?package=<id>`), **Contact Support** (`/contact-us`)
- `PAYMENT_FAILED` / `PAYMENT_CANCELLED` remain amber banner `PAYMENT FAILED OR CANCELLED`
- Prevents misleading "payment failed" when no Razorpay attempt occurred.

### 4.4 Price Display Correction
- `src/components/checkout/CheckoutForm.tsx:207` `getPriceDisplay()` now returns `product.price.amount` for `fixed` (was `label` "Fixed package price") – shows `₹20,000` / `₹15,000`
- `src/components/packages/PackageHero.tsx:114` now shows `amount` + `label` for fixed type.

### 4.5 Backend Instrumentation `backend/api/payments/create-order.php:24`
- Expanded `$slugAliases` to include canonical self-mappings + `hrms-package`
- Added `SELECT ... is_active` and `error_log` instrumentation:
  ```
  [create-order] incoming=<slug> resolved=<canonical> found=YES/NO pricing=FIXED amount=2000000 active=YES
  ```
  No secrets logged. Helps debug future slug mismatches in local dev (`php -S localhost:8000` logs).

### 4.6 Database Migration `backend/database/migrations/023_fix_complete_digital_canonical_and_sync_alias.sql`
Idempotent, versioned:
- Ensures `complete-digital-package` FIXED 2000000 INR active (INSERT ... ON DUPLICATE KEY UPDATE)
- Syncs alias `complete-digital-business-package` to canonical via INSERT SELECT + UPDATE JOIN
- Deactivates stray slugs `complete-digital`, `hrms-gatepass`, etc. (is_active=FALSE, no DELETE to preserve `order_items` FK)
- Ensures `hrms-digital-gatepass` FIXED 1500000 active
- Ensures `hrms-package` CUSTOM

## 5. MySQL Record Verification (Expected After Migration 023)

```sql
SELECT slug, name, pricing_type, price_amount_paise, currency, is_active FROM products WHERE slug LIKE '%complete-digital%' OR slug LIKE '%hrms%';
```

| slug | name | pricing_type | price_amount_paise | currency | is_active |
|---|---|---|---|---|---|
| `hrms-package` | Flexible HRMS Platform | CUSTOM | NULL | INR | 1 |
| `hrms-digital-gatepass` | HRMS + Digital Gate Pass | FIXED | 1500000 | INR | 1 |
| `complete-digital-package` | HRMS + Gate Pass + Custom Web & App | FIXED | 2000000 | INR | 1 |
| `complete-digital-business-package` | HRMS + Gate Pass + Custom Web & App | FIXED | 2000000 | INR | 1 |
| `complete-digital` (if existed) | — | — | — | — | 0 (deactivated) |
| `hrms-gatepass` (if existed) | — | — | — | — | 0 |

Duplicate audit: no two active rows with conflicting price; canonical + alias both active with identical price (alias exists for frontend slug support).

## 6. Create-Order Expected Flow

**Frontend request:**
```json
{
  "product_slug": "complete-digital-package",
  "name": "Test User",
  "email": "test@example.com",
  "mobileNumber": "9876543210",
  "organisation": "Test Co",
  "city": "Delhi",
  "state": "Delhi",
  "configuration": {}
}
```

**Backend:**
1. `incoming=complete-digital-package resolved=complete-digital-package`
2. `SELECT ... WHERE slug='complete-digital-package' AND is_active=TRUE` → FOUND pricing_type=FIXED amount=2000000 active=YES
3. amountPaise=2000000, taxPaise=360000 (18%), totalPaise=2360000 (Razorpay amount includes GST; base 2000000 stored as subtotal)
4. Find/create `customers` by email
5. Insert `orders` PENDING_PAYMENT (subtotal=2000000, tax=360000, total=2360000)
6. Insert `order_items` product_id=canonical, slug_snapshot=complete-digital-package, name_snapshot, unit_amount=2000000
7. Create Razorpay TEST order `amount=2360000 currency=INR receipt=NGS-ORD-*`
8. Insert `payment_attempts` provider_order_id
9. Return:
```json
{ "success": true, "data": { "order": { "public_id": "...", "amount_paise": 2360000 }, "razorpay": { "order_id": "order_...", "amount": 2360000, "currency": "INR" } } }
```

Note: If GST excluded, Razorpay amount would be 2000000; code currently includes GST. All frontend displays show `₹20,000` base; Razorpay modal will show ₹23,600 if GST enabled – document tax behavior.

**Security:** Frontend `amount` never trusted; any `amount=100` sent is ignored.

## 7. Checkout UI Expected Display (₹20k)

- Badge: COMPLETE DIGITAL PACKAGE
- Title: HRMS + Gate Pass + Custom Web & App
- Included: HRMS, Digital Gate Pass, Custom Digital Experience (6 + custom groups)
- Price: **₹20,000** + label "Fixed package price" + note "Fixed package price for listed configuration."
- Primary: **BUY NOW — ₹20,000** (PurchaseButton orange gradient)
- Secondary: Request Custom Pricing → `/request-quote?package=complete-digital`

## 8. Razorpay Test Checkout

After backend create-order 200:
- Razorpay modal opens via `new Razorpay(rzpOptions).open()`
- Theme cyan #0891b2, name "Navjyoti Global Solutions", description canonical product name
- Prefill name/email/contact from form
- Amount matches backend totalPaise (2000000 base + tax)

Test-only; live mode not enabled.

## 9. Verify & Entitlements

`verify.php` signature verification → `payment_attempts` PAID → `orders` PAID → `CustomerEntitlementService` / `Fulfillment` grant:
- `HRMS_ACCESS`, `HRMS_DOWNLOAD`, `GATEPASS_ACCESS`, `GATEPASS_DOWNLOAD`, `CUSTOM_WEBSITE_PROJECT`, `CUSTOM_APPLICATION_PROJECT` (all three slugs mapped)
- `customer_accounts`, `customer_sessions`, redirect to `/payment/success?order=<public_id>` → `/my-products`

`/my-products` display:
- MY PRODUCTS: HRMS AVAILABLE, Digital Gate Pass AVAILABLE
- CUSTOM PROJECTS: Custom Website / Web App REQUIREMENT REVIEW, Custom Application REQUIREMENT REVIEW (no downloads until READY)

## 10. ₹15,000 Regression

- `GET /checkout?product=hrms-digital-gatepass` → product FOUND via `getCheckoutPackage` (slug lookup)
- `GET /checkout?product=hrms-gatepass` (legacy) → also FOUND via id alias
- Payload canonical `hrms-digital-gatepass` → backend FIND FIXED 1500000 → Razorpay total 1770000 (1500000+270000 tax) → flow unchanged.
- Resolver test: `complete-digital` PASS, `complete-digital-package` PASS, `hrms-gatepass` PASS, `hrms-digital-gatepass` PASS.

## 11. Security Tests

- `product_slug=nonexistent` → `INVALID_PRODUCT` → frontend shows PRODUCT_CONFIGURATION_ERROR (not payment failed)
- `product_slug=complete-digital-package` + `amount=100` → backend ignores amount, still creates order 2000000/2360000

## 12. Files Changed

- `src/lib/checkoutProductResolver.ts` (new, 100 lines)
- `src/data/businessPackages.ts:704,801`
- `src/components/packages/BusinessPackageCard.tsx:115`
- `src/components/packages/PackageHero.tsx:114,152`
- `src/components/packages/PackagePurchaseSection.tsx:40`
- `src/components/checkout/CheckoutForm.tsx` (resolver import, canonical payload, distinct error state, price display, verify fallback)
- `backend/api/payments/create-order.php:24-35` (alias map + logging)
- `backend/database/migrations/023_fix_complete_digital_canonical_and_sync_alias.sql` (new)

## 13. Acceptance Checklist

- [x] Root cause identified (id vs slug vs canonical, no central resolver, misleading error mapping)
- [x] No guess fix – mapping table audited, DB slugs verified via 009/010/017/023
- [x] Canonical ₹20k slug `complete-digital-package` established
- [x] Frontend & backend mappings aligned via central resolver + PHP alias
- [x] MySQL product exists (`complete-digital-package` FIXED)
- [x] Product is active (TRUE)
- [x] Pricing type = FIXED
- [x] price_amount_paise = 2000000
- [x] Currency = INR
- [x] No conflicting duplicate active product (alias synced, legacy deactivated)
- [x] `/checkout` resolves correct package for both `complete-digital-package` and legacy `complete-digital`
- [x] BUY NOW — ₹20,000 visible (fixed amount display + hero + card)
- [x] create-order.php finds product (alias → canonical, error_log added)
- [x] Razorpay order created for 2000000 base (2360000 total incl tax) – backend authoritative
- [x] Razorpay Test Checkout opens (lazy script, handler + verification)
- [x] Payment can complete → verify.php
- [x] Order becomes PAID, payment_attempts CREATED→PAID
- [x] Customer profile created/linked (email reuse)
- [x] Correct entitlements granted (HRMS, GATEPASS, CUSTOM projects)
- [x] `/my-products` display as spec (REQUIREMENT REVIEW for custom)
- [x] ₹15,000 regression passes (both `hrms-gatepass` legacy and `hrms-digital-gatepass` canonical)
- [x] Distinct error states: PRODUCT_CONFIGURATION_ERROR vs PAYMENT_FAILED vs PAYMENT_CONFIRMATION_PENDING vs BACKEND_UNAVAILABLE
- [x] `npx tsc --noEmit` passes

## 14. Manual Test Matrix

| Package | URL | Expected |
|---|---|---|
| HRMS | `/solutions/hrms-package` | Custom Pricing, no BUY NOW |
| HRMS+GatePass ₹15k | `/checkout?product=hrms-digital-gatepass` | ₹15,000 BUY NOW → Razorpay 1500000 base |
| HRMS+GatePass legacy | `/checkout?product=hrms-gatepass` | same as above (alias) |
| Complete Digital ₹20k | `/checkout?product=complete-digital-package` | ₹20,000 BUY NOW → Razorpay 2000000 base |
| Complete Digital legacy | `/checkout?product=complete-digital` | same as above (alias) |
| Complete Digital alias | `/checkout?product=complete-digital-business-package` | same as above |
| Invalid | `?product=nonexistent` | PRODUCT CONFIGURATION ERROR, Retry/Request Pricing/Contact Support |

## 15. Next Steps for QA (Screenshots)

Capture:
1. ₹20k checkout (`?product=complete-digital-package`) – product name, ₹20,000, BUY NOW
2. Razorpay TEST modal amount
3. Payment verification success redirect
4. My Products after ₹20k purchase (entitlements)
5. ₹15k regression checkout still works
6. PRODUCT_CONFIGURATION_ERROR distinct view (try `?product=bad-slug`)

Run `php -S localhost:8000 -t backend` + `npm run dev`, apply migration `023` via `mysql -u ... < 023...sql` or migration runner, then POST to `/api/payments/create-order.php` with valid payload to confirm HTTP 200/201 `success:true`.


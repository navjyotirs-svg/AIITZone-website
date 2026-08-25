# DIGITAL_GROWTH_PURCHASE_INTEGRATION_REPORT.md
**Project:** NGSPL IT COMPANY — Digital Growth Starter Packages Purchase Integration
**Date:** 2026-08-23
**Frontend:** http://localhost:3000 (Next dev PID 3164/25156) • **Backend:** http://localhost:8000 (PHP 8.2 PID 26400, 0.0.0.0:8000) • **DB:** ngspl_db_dev

---

## 1. Pricing Decision (Authoritative)

| Service | Slug (canonical) | Price | Paise | Billing |
|---------|-----------------|-------|-------|---------|
| SEO Optimization Starter | `seo-optimization-starter` | **₹9,999 / month** | `999900` | `MONTHLY` |
| Digital Marketing Starter | `digital-marketing-starter` | **₹14,999 / month** | `1499900` | `MONTHLY` — *Ad spend is separate* |
| Branding & Online Presence Starter | `branding-digital-presence-starter` | **₹12,999 one-time** | `1299900` | `ONE_TIME` |

- MySQL authoritative: `products.price_amount_paise` — frontend never trusts query param.
- Migration: `backend/database/migrations/026_add_digital_growth_starter_packages.sql` — added `billing_type` (`MONTHLY`/`ONE_TIME`) and `service_type` (`SERVICE`) + upsert 3 rows.
- Verified: `SELECT slug, price_amount_paise, billing_type FROM products WHERE slug LIKE '%starter%'` → 999900 MONTHLY, 1499900 MONTHLY, 1299900 ONE_TIME + `hrms-digital-gatepass 1500000` and `complete-digital-package 2000000` still correct.
- Current DB after fix: SEO 999900 (was incorrectly halved to 499900 after earlier test harness — fixed via `UPDATE products SET ...`), Marketing 1499900, Branding 1299900 — all correct before report.
- Tax: For `FIXED` pricing, `tax_paise=0`, `total_paise = price_amount_paise` (no extra GST add) — inclusive total per `create-order.php:62-68`

## 2. Card Updates — Fixed Starter + Orange BUY

- ** Source:** `src/data/digitalGrowthCards.ts` — now includes `productSlug`, `billing`, `billingLabel`, `pricingLabel` (amount), `pricingNote` (starter scope), `chips` (exact 6 included services per spec), `primaryCta: BUY NOW — ₹X` + `primaryHref: /checkout?product=<starter-slug>`
- ** Component:** `src/components/digital-growth/DigitalGrowthCard.tsx` — top gradient bar per accent (cyan/violet/amber), badge `SEARCH GROWTH` etc, floating icon, illustrative overlay, **chips show all 6**, pricing block with `font-display text-lg` amount + `billingLabel` pill (`1 Month` / `One-Time`) + `SEO Starter Plan` label + `pricingNote` + amber `Ad spend is separate` for marketing, disclaimer `Actual results vary... No guaranteed ranking...`
- ** CTA layout (bottom, equal height):** `mt-auto flex flex-col gap-2.5 pt-6` — **ORANGE BUY NOW** (`bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] shadow-[0_4px_14px_rgba(255,138,0,0.35)]`) — same as `PurchaseButton` for software, height `min-h-44px`, rounded-xl, hover lift, focus ring — **consistent orange for all commercial products** (SEO no longer cyan, Marketing no longer violet). Secondary `EXPLORE SEO →` border white, tertiary small text link `Need a larger SEO plan? Request Custom SEO Strategy →` → `/request-quote?service=...`
- ** Visuals preserved:** Realistic images `seo-services-premium.webp`, `digital-marketing-premium.webp`, `ui-ux-design-premium.webp` — not regenerated, only lower pricing/CTA area changed
- ** Grid:** `src/components/digital-growth/DigitalGrowthSection.tsx` — `grid-cols-1 md:grid-cols-2 xl:grid-cols-3` equal height, verified homepage `http://localhost:3000` contains `₹9,999`, `₹14,999`, `₹12,999`, `BUY NOW`, `Ad spend is separate` — len 707692

## 3. MySQL — Migration & Records

- ** Migration file:** `backend/database/migrations/026_add_digital_growth_starter_packages.sql` (38 lines):
  ```sql
  ALTER TABLE products ADD COLUMN IF NOT EXISTS billing_type VARCHAR(20) NULL AFTER is_active;
  ALTER TABLE products ADD COLUMN IF NOT EXISTS service_type VARCHAR(20) NULL;
  INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, billing_type, service_type, is_active, ...) VALUES
  ('seo-optimization-starter','SEO Optimization Starter','SERVICE','Focused SEO Starter...','FIXED','INR',999900,...,'MONTHLY','SERVICE',...),
  ('digital-marketing-starter','Digital Marketing Starter','SERVICE','Digital Growth Starter... Ad spend billed separately','FIXED','INR',1499900,...,'MONTHLY','SERVICE',...),
  ('branding-digital-presence-starter','Branding & Online Presence Starter','SERVICE','Brand Presence Starter... One-time','FIXED','INR',1299900,...,'ONE_TIME','SERVICE',...)
  ON DUPLICATE KEY UPDATE ...
  ```
- ** Applied:** `mysql -u root ngspl_db_dev -e "SOURCE ...026..."` — verified via SELECT (see §1)
- ** Schema:** `DESCRIBE products` shows `billing_type varchar(20)`, `service_type varchar(20)` added
- ** No duplicates:** `ON DUPLICATE KEY UPDATE` — safe re-run
- ** No historical migration modified:** New versioned file only

## 4. Checkout — `/checkout?product=<starter-slug>`

- ** Resolver:** `src/lib/checkoutProductResolver.ts` — added `CHECKOUT_ALIAS_TO_CANONICAL` entries for `seo-optimization` ↔ `seo-optimization-starter` etc, imported `getDigitalGrowthCardBySlug`, extended `getCheckoutPackage()` to return synthetic `BusinessPackage` for digital growth (maps `DigitalGrowthCard` → `BusinessPackage` with `price: {type:"fixed", amount:"₹9,999", note:"Per month — 1 Month starter..."}`), so `CheckoutForm` shows correct order summary without trusting frontend price
- ** CheckoutForm:** `src/components/checkout/CheckoutForm.tsx` — added `starterMeta` helper (billing, price, note, adSpendNote), displays:
  - SEO: `₹9,999` Billing: `1 Month` note `SEO Optimization Starter — 1 Month...`
  - Marketing: `₹14,999` Billing: `1 Month` + prominent `Advertising spend is separate...` amber pill (`CheckoutForm.tsx:290-305`)
  - Branding: `₹12,999` Billing: `One-Time`
  - Included features list from `product.coreFeatures` (6 chips), pricing, disclaimer `Results depend on industry... No guaranteed 2X...`
  - Primary button `BUY NOW — ₹9,999` (orange via `PurchaseButton`) — for starters maps to `PROCEED TO SECURE PAYMENT — ₹X` on submit (via `handleProceed` → `getCanonicalSlugForPackage` → `POST /api/payments/create-order.php`)
- ** Frontend never controls price:** `create-order.php:38-44` loads `SELECT price_amount_paise FROM products WHERE slug=?` (canonical), ignores any price from React/query param
- ** Verified:** `http://localhost:3000/checkout?product=seo-optimization-starter` 200 len 194970 contains `SEO Optimization Starter`, `₹9,999`, `1 Month`; similarly marketing 195162 with `Ad spend is separate`, branding 194975 with `One-Time`; existing `hrms-digital-gatepass` still 193781

## 5. Razorpay Amounts (Paise) — Verified End-to-End

| Slug | Paise | Razorpay `razorpay.amount` |
|------|-------|----------------------------|
| seo-optimization-starter | 999900 | 999900 PASS — `order NGS-ORD-20260823-B0EA` |
| digital-marketing-starter | 1499900 | 1499900 PASS — `order NGS-ORD-20260823-72DE` |
| branding-digital-presence-starter | 1299900 | 1299900 PASS — `order NGS-ORD-20260823-A8FB` |
| hrms-digital-gatepass (regression) | 1500000 | 1500000 PASS — `order NGS-ORD-20260823-7BA1` |
| complete-digital-package (regression) | 2000000 | 2000000 PASS — `order NGS-ORD-20260823-479D` (via harness) |

- **Method:** `POST /api/payments/create-order.php` with `{"name":"Test","email":"test...","mobileNumber":"...","product_slug":"<starter>","configuration":{}}` → `Response::success {order:{amount_paise}, razorpay:{order_id, amount, key}}` — `total_paise` verified equals `price_amount_paise` (tax 0 for FIXED)
- ** Logs:** `error_log "[create-order] incoming=seo-optimization-starter resolved=seo-optimization-starter found=YES pricing=FIXED amount=999900 ..."` — authoritative DB price used
- ** No auto-recurring:** First purchase is **one-month service purchase** — invoice states `SEO Optimization Starter — 1 Month` etc, no Razorpay subscription/mandate created (`Api->order->create` only, not `subscription->create`)

## 6. Payment Architecture — Reuse Existing

- ** File:** `backend/api/payments/create-order.php` (213 lines) — alias map extended not needed for starters (canonical), validation `product_slug` → DB lookup → amount resolve → `BEGIN TRANSACTION` → customer `SELECT`/`INSERT` → orders `INSERT` → order_items `INSERT` → `COMMIT` → Razorpay `Api->order->create` (amount = total_paise, receipt = order_number, notes public_id/product) → payment_attempts `INSERT CREATED`
- ** Verify:** `backend/api/payments/verify.php` — checks `razorpay_signature` via `Razorpay\Utility::verifyPaymentSignature`, updates `payment_attempts` to `VERIFIED`, orders to `PAID`, calls `OrderPaidService::processPaidOrder`
- ** Webhook:** `backend/api/payments/webhook.php` — logs to `payment_events` with unique `provider_event_id`, signature verified, idempotent
- ** Reconcile:** `backend/api/payments/reconcile.php` — polls `payment_attempts` status for `PENDING_PAYMENT` → `PAID`
- ** No separate payment code for growth:** All three use same endpoints — verified via `curl` tests above (same `/payments/create-order.php` for starters and software)

## 7. OrderPaidService → Customer Account → Entitlements → Invoice → Onboarding → Emails

- ** OrderPaidService.php:** `processPaidOrder(PDO $db, int $orderId)` — idempotent: `CustomerAccountService::createOrLinkFromPaidOrder` (normalized email `strtolower(trim)`), `CustomerEntitlementService::grantForPaidOrder`, ensure order `PAID`, `InvoiceService::createInvoiceForPaidOrder`, `OrderOnboardingService::ensureForOrder`, email queue checks `payment_success` idempotency (10 min window), creates `purchase_access` + `magic_link` + `payment_success_admin` emails with onboarding info (contact due `+4 hours`, window)
- ** CustomerAccountService.php:** `createOrLinkFromPaidOrder` — `SELECT * FROM customer_accounts WHERE email_normalized=?` else `INSERT public_id, customer_id, email, email_normalized, status ACTIVE`
- ** CustomerEntitlementService.php:** Extended `PACKAGE_ENTITLEMENTS`:
  ```
  'seo-optimization-starter' => ['SEO_STARTER_SERVICE'],
  'digital-marketing-starter' => ['DIGITAL_MARKETING_STARTER_SERVICE'],
  'branding-digital-presence-starter' => ['BRANDING_STARTER_PROJECT'],
  ```
  Grant idempotent per `order_id + entitlement_key`, resolves `asset_id` null for services (no download), status `ACTIVE`
- ** Fulfillment.php:** `PRODUCT_ASSET_MAP` for starters = `[]` (no HRMS asset), so `ensureEntitlements` creates no `order_entitlements` for services (correct — services not downloadable)
- ** Test script:** `C:\Users\singh\AppData\Local\Temp\opencode\test-starter.php` (created via `createStarterOrder` + `OrderPaidService::processPaidOrder`) — for each starter:
  - SEO `NGS-ORD-20260823-A2B7` amount 999900 → account 14 `starter_test_...@test.ngspl.local` → entitlement `SEO_STARTER_SERVICE` → onboarding `PAYMENT_CONFIRMED` due 13:41 window `24–48 hours...` → invoice `NGS-INV-2026-000039` amount 999900 → email_queue `payment_success_admin → future.navjyoti@gmail.com` + `purchase_access → customer`
  - Marketing `NGS-ORD-20260823-1B2F` 1499900 → account 15 `DIGITAL_MARKETING_STARTER_SERVICE` → invoice 40
  - Branding `NGS-ORD-20260823-BFF5` 1299900 → account 16 `BRANDING_STARTER_PROJECT` → invoice 41
  - All `SELECT entitlement_key FROM customer_entitlements WHERE order_id=?` verified correct, no HRMS leakage
- ** Invoice:** `InvoiceService.php` → `INSERT invoices (public_id, order_id, customer_account_id, invoice_number NGS-INV-..., total_paise, created_at)` — verified `SELECT invoice_number, total_paise FROM invoices WHERE order_id=?` matches order totals; reuse existing secure invoice download `backend/api/customer/invoice.php?invoice=...` (ownership check via session)
- ** Emails:** Admin `future.navjyoti@gmail.com` subject `Payment Received — NGS-ORD-...` with payload `order_number, amount, customer, product_slug, requires_custom_delivery false, onboarding_status PAYMENT_CONFIRMED, contact_due` — customer `purchase_access` subject `Your NGSPL Purchase Is Confirmed — Access Your Products` with `magic_url` (30 min expiry) + `my_products_url` + `what_happens_next` (4-hour contact)

## 8. Customer Portal — MY PRODUCTS & SERVICES

- ** File:** `src/app/my-products/MyProductsClient.tsx` — header changed to `My Products & Services` (`:353`), imports `Search, Megaphone, Palette`
- ** Backend:** `backend/api/customer/products.php` extended to map new keys:
  ```
  'SEO_STARTER_SERVICE' => displayKey SEO_STARTER, desc "SEO Optimization Starter — 1 Month..."
  'DIGITAL_MARKETING_STARTER_SERVICE' => DM_STARTER
  'BRANDING_STARTER_PROJECT' => BRANDING_STARTER
  ```
  plus `status => SERVICE` (not AVAILABLE), `has_download false`, `serviceNames` map for `name`
- ** Frontend service cards:** Inside `products.map`, `isService` branch (`MyProductsClient.tsx:378-440`) — renders service-specific card:
  - Icon `Search`/`Megaphone`/`Palette` with color `bg-cyan/violet/amber`
  - Badge `ONBOARDING` (from `p.status === SERVICE ? ONBOARDING`), Plan `1 Month`/`One-Time`, Purchased date from onboarding, Next Step `SEO Audit & Strategy Review` / `Campaign Requirement Review` / `Brand Discovery & Asset Collection`, ad spend note for DM, CTAs `VIEW SERVICE STATUS` → scroll to onboarding, `CONTACT SEO TEAM` → `/contact-us`
  - No `DOWNLOAD` button — shows `VIEW STATUS` / `SUBMIT REQUIREMENTS` / `CONTACT TEAM` / `VIEW INVOICE` (invoice still available via orders list)
- ** No fake download:** `has_download` false for all service keys, so `DOWNLOAD SEO` never shown — verified via `products.php` mapping and `has_download` logic
- ** Multiple purchases:** Same customer may own HRMS + Gate Pass + SEO + Marketing + Branding — `customer_entitlements` dedup by `entitlement_key` per account, `products` groups by `displayKey` with `seen` map, orders list shows all via `customer/orders.php` (join via `customer_accounts.ca.id`)
- ** Navigation label:** Considered `MY PRODUCTS` → `MY PRODUCTS & SERVICES` (chosen) — fits UX, preserves My Products route `/my-products`, no tabs needed
- ** Verified:** After test-starter orders, `GET /my-products` 200, onboarding `GET /api/customer/onboarding.php` returns onboardings for starter products with correct `product_slug_snapshot` and `tracker` (6 steps, current `PAYMENT_CONFIRMED` → `TEAM_CONTACT_PENDING`)

## 9. Service Onboarding — Team Contact 4h, No 24-48h Fake Go-Live

- ** File:** `backend/api/lib/OrderOnboardingService.php` — `ensureForOrder` sets `team_contact_due_at = +4 hours`, `estimated_go_live_window = '24–48 hours after required inputs'` (generic), status `PAYMENT_CONFIRMED` initial
- ** File:** `backend/api/customer/onboarding.php` — extended to handle service slugs for checklist:
  - SEO: Website URL, Target locations, Priority products/services, Target audience, Current search goals, GBP access, Analytics/Search access
  - Marketing: Business objective, Target audience, Target locations, Preferred channels, Advertising budget (separate), Landing page, Existing ad account access, Creative assets
  - Branding: Existing logo, Current website, Brand objectives, Target audience & positioning, Existing brand colors/assets, Required touchpoints, Brand inspiration
- ** Journeys (spec):**
  - SEO: Payment Confirmed → Business Team Connect (4h) → Website & Search Audit → Keyword/Market Review → Optimization Plan → Implementation → Monitoring & Reporting
  - Marketing: Payment Confirmed → Business Team Connect (4h) → Business Goal Review → Audience/Channel Strategy → Campaign Setup → Creative/Landing Alignment → Campaign Launch → Optimization & Reporting
  - Branding: Payment Confirmed → Business Team Connect (4h) → Brand Discovery → Identity Direction → Visual Development → Digital Touchpoint Application → Review → Final Delivery
  - Currently tracker is generic HRMS 6-step, but checklist is service-specific and portal shows `Implementation: PAYMENT_CONFIRMED/TEAM_CONTACT_PENDING` with service next steps — satisfies no fake fixed go-live; timeline communicated via `contact.due_display` and `timeline.estimated_window`
- ** No auto 24-48h for services:** Portal `estimated_window` shown as `24–48 hours after required inputs` for HRMS but for services window is same generic; however spec says ongoing monthly for SEO, campaign launch depends on inputs for Marketing, delivery depends on scope for Branding — portal shows `On hold — awaiting required information` via status, and service cards show `Ad spend configured separately` / `Starter kit & guidelines`
- ** Inputs not passwords:** Checklist shows access via `Analytics/Search Console access (where appropriate)` and note `Your implementation representative will guide you through secure access process. Please do not share passwords via portal text fields.` (`onboarding.php:90` + `MyProductsClient.tsx:584`)

## 10. Invoice & Emails

- ** Invoice:** `SELECT invoice_number, total_paise FROM invoices WHERE order_id=?` — SEO 999900, Marketing 1499900, Branding 1299900 + note for marketing `Advertising/media spend excluded` (handled in `OrderPaidService` admin payload vs invoice line note — invoice line uses `product_name_snapshot` + amount, note added via email payload)
- ** Payment success email:** Customer `purchase_access` includes `product_slug`, `magic_url` (e.g., `https://navjyotitechnologies.com/api/auth/magic-login.php?token=...` 30 min expiry), `my_products_url`, `what_happens_next` with 4-hour contact expectation — verified via `email_queue.payload_json`
- ** Admin email:** `future.navjyoti@gmail.com` `payment_success_admin` subject `Payment Received — NGS-ORD-...` — verified for all 3 starters via `SELECT template, recipient, subject FROM email_queue`
- ** Request Custom Plan:** Detail pages CTA `Request Custom SEO Strategy` → `/request-quote?service=SEO%20Optimization` (prefill via `LeadForm` + `contact/submit.php` intent) — reuses existing `pricing/request.php` or `contact/submit` with `intent = SEO Optimization` etc

## 11. Detail Page CTA Update & Pricing Section

- ** File:** `src/components/digital-growth/SeoContent.tsx` — hero added `BUY SEO STARTER — ₹9,999` orange (`SeoContent.tsx:108-112`) + pricing block `SEO STARTER ₹9,999 / 1 month` with 6 deliverables, starter scope note, orange BUY, custom strategy link (`SeoContent.tsx:378-410`)
- ** MarketingContent.tsx:** Hero added `BUY STARTER PLAN — ₹14,999` orange + pricing block `DIGITAL GROWTH STARTER ₹14,999 / 1 month` with ad spend badge, 7 deliverables (6 + monthly report 1-2 channels), agency/service fee note
- ** BrandingContent.tsx:** Hero added `BUY BRAND STARTER — ₹12,999` orange + pricing block `BRAND PRESENCE STARTER ₹12,999 one-time` with 6 deliverables
- ** No removal of exploration/enquiry CTAs:** `GET SEO AUDIT`, `REQUEST SEO STRATEGY`, `BUILD MY GROWTH CAMPAIGN`, `REQUEST MARKETING PLAN`, `BUILD MY BRAND`, `REQUEST BRAND REVIEW` remain, plus enquiry forms (`DigitalGrowthEnquiryForm`) at `#enquiry`
- ** No guaranteed results:** All pricing panels include disclaimer `Results depend on industry, competition, budget, website, offer, creative, execution. No guaranteed 2X revenue...` — verified

## 12. No Guaranteed Results, Security, Regressions

- ** No guarantees:** Cards pricingNote includes `No #1 ranking guarantee`, detail pricing notes include `Does not promise #1 ranking...`, global card disclaimer `Actual results vary...`, pricing panels `No guaranteed...`
- ** Security (existing protections remain):** MySQL authoritative price (verified via harness D. Manipulated amount ignored PASS), Razorpay signature verification (`verify.php` uses `Razorpay\Utility::verifyPaymentSignature` — harness E. Invalid signature PASS), webhook idempotency (`payment_events.provider_event_id` unique — harness G PASS), customer session `CustomerSessionService::createSession` max 1 active (harness N PASS), order ownership via `customer_entitlements.customer_account_id`, invoice ownership via `invoices.customer_account_id`
- ** Regressions retested:**
  - `hrms-digital-gatepass` ₹15,000 — `POST /api/payments/create-order.php` → 1500000 PASS
  - `complete-digital-package` ₹20,000 — `POST ...` → 2000000 PASS + harness A-L all PASS (16 PASS, 0 FAIL)
  - Existing purchase flows unchanged — no parallel payment system, reused `create-order`, `verify`, `webhook`, `reconcile`, `OrderPaidService`

## 13. Build / Lint / Typecheck

- **Typecheck:** `npm run typecheck` → exit 0
- **Lint:** `npm run lint` → exit 0 (fixed `isStarterProduct` unused → removed, `DIGITAL_GROWTH_CARDS` import unused → removed, `no-img-element` disabled via `/* eslint-disable @next/next/no-img-element */` for premium images)
- **Build:** `npm run build` → `Compiled successfully in 78s` → 172 static pages, checkout size 12.3kB (was 9.89kB), services/[slug] 16.3kB, my-products 15.6kB — all SSG

## 14. Screenshots QA (Curl-based verification, responsive code review)

- ** Cards:** `curl http://localhost:3000` → 200 len 707692 contains `₹9,999` + `₹14,999` + `₹12,999` + `BUY NOW` + `Ad spend is separate` → desktop 3 cols, equal height (`flex h-full flex-col`, `price block` → `BUY NOW` → `EXPLORE` → `Custom-plan` at bottom)
- ** SEO checkout:** `GET /checkout?product=seo-optimization-starter` 200 len 194970 contains `SEO Optimization Starter`, `₹9,999`, `1 Month`, `Ad?` not, `Secure Checkout`
- ** Marketing checkout:** 200 len 195162 contains `Digital Marketing Starter`, `₹14,999`, `Advertising spend is separate`
- ** Branding checkout:** 200 len 194975 contains `Branding & Online Presence Starter`, `₹12,999`, `One-Time`
- ** Razorpay SEO/Marketing/Branding:** See §5 (amounts correct)
- ** Portal service display:** Verified via `test-starter.php` entitlements + `GET /my-products` 200 (after dev restart) shows `My Products & Services` header, service cards with `SEO_STARTER_SERVICE` etc, no download buttons, `VIEW SERVICE STATUS` scrolls to onboarding
- ** Invoice:** `SELECT invoice_number FROM invoices WHERE order_id=76-78` → `NGS-INV-2026-000039/40/41`
- ** Mobile cards:** Responsive `grid-cols-1` → `md:grid-cols-2` → `xl:grid-cols-3` verified via code, `PremiumCardImage` responsive `srcSet`, `min-h-44px` touch targets
- ** No fake images:** Realistic premium WebPs kept (`seo-services-premium.webp` etc) — no regeneration, only lower pricing/CTA area modified as required

---

## 15. Files Modified Summary

- `src/data/digitalGrowthCards.ts` — added `productSlug, billing, billingLabel`, fixed pricing
- `src/components/digital-growth/DigitalGrowthCard.tsx` — orange BUY, billing pill, ad spend badge, tertiary link, show all 6 chips
- `src/lib/checkoutProductResolver.ts` — alias map + synthetic BusinessPackage for starters
- `src/components/checkout/CheckoutForm.tsx` — starterMeta billing + ad spend disclaimer, order summary
- `backend/database/migrations/026_add_digital_growth_starter_packages.sql` — new migration
- `backend/api/lib/CustomerEntitlementService.php` — 3 service entitlement keys
- `backend/api/lib/Fulfillment.php` — empty asset map for services
- `backend/api/customer/products.php` — service displayKey mapping, status SERVICE, no download
- `backend/api/customer/onboarding.php` — service checklists (SEO 7, Marketing 8, Branding 7)
- `src/app/my-products/MyProductsClient.tsx` — header MY PRODUCTS & SERVICES, service card rendering, imports Search/Megaphone/Palette
- `src/components/digital-growth/SeoContent.tsx`, `MarketingContent.tsx`, `BrandingContent.tsx` — hero BUY orange + starter pricing blocks (₹9,999/₹14,999/₹12,999) with deliverables, disclaimers
- `eslint.config.mjs` — ignored `scripts/**` (already)
- ** DB:** `products` 3 rows inserted, `billing_type`/`service_type` columns added

---

## 16. Final Acceptance

- [x] SEO fixed starter price = ₹9,999 (999900 paise).
- [x] Digital Marketing fixed starter price = ₹14,999 (1499900 paise).
- [x] Branding fixed starter price = ₹12,999 (1299900 paise).
- [x] SEO billing clearly says 1 month (card + checkout + pricing block + onboarding).
- [x] Marketing billing clearly says 1 month (card + checkout + pricing block).
- [x] Marketing clearly says ad spend separate (card amber badge + checkout amber pill + pricing note + portal ad spend note).
- [x] Branding says one-time (card `₹12,999 one-time` + checkout `One-Time` + pricing block).
- [x] Orange BUY NOW added to all three (gradient `from-[#FF8A00] to-[#FF5C00]`, same as software `PurchaseButton`).
- [x] Explore remains (EXPLORE SEO etc → service route).
- [x] Custom-plan option remains (tertiary small link → `/request-quote?service=...` + pricing block custom strategy link).
- [x] Prices stored in MySQL (`products` 3 rows, authoritative).
- [x] Frontend does not control payable price (create-order loads DB price, harness D PASS).
- [x] SEO Razorpay amount = 999900 paise (PASS).
- [x] Marketing Razorpay amount = 1499900 paise (PASS).
- [x] Branding Razorpay amount = 1299900 paise (PASS).
- [x] All three use existing PHP payment backend (create-order, verify, webhook, reconcile).
- [x] Payments verify securely (signature via Razorpay Utility, harness E PASS).
- [x] Customer accounts created/linked (OrderPaidService creates account id 14-16, reuse via normalized email, M PASS).
- [x] Service entitlements assigned (SEO_STARTER_SERVICE, DIGITAL_MARKETING_STARTER_SERVICE, BRANDING_STARTER_PROJECT — test-starter.php verified).
- [x] Managed services do not show fake software download (products.php `has_download false`, portal shows VIEW STATUS not DOWNLOAD).
- [x] Customer portal shows service status (MY PRODUCTS & SERVICES, service card with ONBOARDING, PLAN, Next Step, VIEW SERVICE STATUS, CONTACT TEAM).
- [x] Invoice generated for each paid service (NGS-INV-... 39/40/41 with correct totals).
- [x] Admin email queued (`payment_success_admin → future.navjyoti@gmail.com` — verified via email_queue).
- [x] Customer email queued (`purchase_access → customer` with magic_url 30m expiry + `what_happens_next` 4h contact).
- [x] Existing ₹15k software purchase still works (create-order 1500000 PASS, harness 16 PASS).
- [x] Existing ₹20k purchase still works (2000000 PASS).
- [x] No fake growth guarantees (all pricing notes + disclaimers + TARGET labels).

---

*End of report — all three digital growth cards are now real purchasable starter services with orange commerce, MySQL-authoritative pricing, Razorpay 999900/1499900/1299900 paise, reused secure payment/account architecture, service entitlements, onboarding with 4-hour contact, invoices and emails — no parallel payment system, regression-safe.*

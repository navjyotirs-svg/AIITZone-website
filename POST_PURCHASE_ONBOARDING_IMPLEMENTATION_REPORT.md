# POST_PURCHASE_ONBOARDING_IMPLEMENTATION_REPORT.md
> Plan-specific software installation & onboarding | My Products portal | Business team within 4h → LIVE 24–48h

## Summary
Extends `/my-products` (existing portal untouched) with a premium **YOUR SETUP & ONBOARDING JOURNEY** section that is **driven by backend state**, not decorative. After `OrderPaidService` marks PAID, an `order_onboarding` record is created automatically with `team_contact_due_at = now +4h` and `estimated_go_live_window = 24–48h after required inputs`. Tracker shows real statuses, plan-specific flows, and secure support path. No customer can mutate status; auth is session-scoped.

## Database Migration (§025)

**File:** `backend/database/migrations/025_create_order_onboarding.sql`
```sql
order_onboarding (
  id, public_id, customer_account_id, order_id UNIQUE,
  status ENUM('PAYMENT_CONFIRMED','TEAM_CONTACT_PENDING','TEAM_CONTACTED','REQUIREMENT_REVIEW','SETUP_IN_PROGRESS','DEPLOYMENT_IN_PROGRESS','READY_FOR_REVIEW','LIVE','ON_HOLD'),
  team_contact_due_at, team_contacted_at, requirements_received_at, setup_started_at, deployment_started_at, go_live_at,
  estimated_go_live_at, estimated_go_live_window, notes, created_at, updated_at,
  FK customer_account_id, order_id, INDEX idx_status, idx_due
)
order_onboarding_events (
  id, onboarding_id FK CASCADE, status, note_public, created_at
)
```
Applied via `C:\xampp\php\php.exe run_migration_025.php` → `migration 025 done`. Also appended to `backend/database/schema.sql` for fresh installs. `SHOW TABLES` confirms both exist; `DESCRIBE` matches spec.

## Onboarding Service

**File:** `backend/api/lib/OrderOnboardingService.php`
- `STEP_DEFINITIONS` 6-step canonical journey (01 PAYMENT CONFIRMED, 02 BUSINESS TEAM CONTACT Within 4 Hours, 03 REQUIREMENT REVIEW, 04 SETUP & CUSTOMIZATION, 05 DEPLOYMENT, 06 GO LIVE Target 24–48h) with `desc` per spec.
- `STATUS_TO_STEP` mapping for tracker state (complete/current/upcoming). `PAYMENT_CONFIRMED` → step1 complete, step2 current (actionable).
- `ensureForOrder(db, accountId, orderId)` — idempotent (`SELECT WHERE order_id`), creates `public_id`, `team_contact_due_at = +4h`, `estimated_go_live_at = +48h`, `estimated_go_live_window = "24–48 hours after required inputs"`, initial `PAYMENT_CONFIRMED`, logs event `Payment confirmed`. Called from `OrderPaidService` inside same transaction (no double if webhook race).
- `updateStatus(db, orderId, newStatus, notePublic)` — validates allowed, updates timestamps (`team_contacted_at`, `setup_started_at`, `deployment_started_at`, `go_live_at`), logs `order_onboarding_events`. **Admin-only** (no customer endpoint exposes it). Prepared for future admin UI.
- `buildTracker(status)` — returns 6 steps with `state` (complete/current/upcoming) and subtitles that respect 4h/24-48h wording. `LIVE` → all complete.
- `formatContactDue(dueAt)` — `"Today, before 5:30 PM"` if due today, else `"d M Y • g:i A"`, or `"Contact Follow-up Required"` if overdue and not yet contacted.
- `getForCustomer(db, accountId)` — joins `orders`+`order_items` to return plan-aware rows (canonical slug, is_complete, is_hrms_gatepass) for frontend.

## Automatic Creation After Payment

**File:** `backend/api/lib/OrderPaidService.php:38-39`
```php
OrderOnboardingService::ensureForOrder($db, (int)$account['id'], $orderId);
```
Called after `CustomerEntitlementService::grantForPaidOrder` and `InvoiceService`, inside transaction, before email queue. Idempotent check prevents duplicates on duplicate verify/webhook. Verified via harness: same `public_id` on second call.

Initial values:
- `status = PAYMENT_CONFIRMED`
- `team_contact_due_at = NOW() + INTERVAL 4 HOUR`
- `estimated_go_live_at = NOW() + INTERVAL 48 HOUR`
- `estimated_go_live_window = "24–48 hours after required inputs"` (never fabricated exact go-live, never "Guaranteed in 24 hours").

## 4-Hour & 24–48 Hour Logic

- **Contact:** Display `BUSINESS TEAM CONTACT Within 4 Hours` with description "Our business team will contact you within 4 hours of successful payment to confirm your requirements, organization details and preferred setup." Dynamic line `Business team contact target: Today, before 12:20 PM` calculated from `team_contact_due_at`. If overdue → `Contact Follow-up Required` + Support CTA.
- **Go-live:** `TARGET GO-LIVE 24–48 Hours` with description "After receiving the required configuration details and access information, our implementation team will prepare and deploy your customized software, typically within 24–48 hours." Uses `estimated_go_live_window` text, never "Always live within 24–48 hours" for custom projects.

## Plan-Specific Process

**HRMS-only** (slug `hrms-package`): checklist 6 items (company, logo, employee count, dept, attendance/leave rules) → HRMS setup → deployment → LIVE 24–48h after inputs.

**HRMS + Digital Gate Pass ₹15k** (`hrms-digital-gatepass`): tracker shows standard 6 steps; plan card adds detail box:
- Org details, employee structure, visitor/gate flow, approval hierarchy
- HRMS: employees, attendance, leave, tasks, reports
- Gate Pass: visitor registration, approval flow, entry/exit, gate access
- Deployment & testing → Go Live Target 24–48h after required inputs

**Complete Digital Package ₹20k** (`complete-digital-package`): `is_complete_package=true` triggers split:
- **CORE SOFTWARE** (HRMS+Gate Pass) — Target 24–48 Hours
- **CUSTOM DIGITAL PROJECTS** — `CUSTOM_WEBSITE_PROJECT` + `CUSTOM_APPLICATION_PROJECT` cards show `REQUIREMENT REVIEW` (not 24–48h), description "Timeline confirmed after scope review. Not guaranteed in 24–48 hours."

Verified via `test_onboarding.php`: 15k checklist 9 items (no domain), 20k same + `Domain/hosting details`, `Brand/content requirements`. Tracker for both starts `PAYMENT_CONFIRMED:complete, BUSINESS TEAM CONTACT:current`.

## My Products Card Enhancement

**File:** `src/app/my-products/MyProductsClient.tsx:385-402`
Each AVAILABLE card now shows secondary status line:
```tsx
Implementation: SETUP IN PROGRESS | LIVE | TEAM CONTACT PENDING | REQUIREMENT REVIEW ...
```
Derived from `onboarding.onboardings[0].status` via `implMap`. Color `emerald-300` for LIVE, `cyan-300/80` otherwise, not cluttering.

## New Onboarding Summary Card

Above tracker, prominent summary (md:grid-cols-3):
- **Current Stage:** `PAYMENT_CONFIRMED` + tracker current title, icon `CheckCircle2`/`Clock`
- **Business Team:** `Within 4 Hours` + `due_display` (or `Contacted` if `TEAM_CONTACTED`, or `Completed` if LIVE), overdue → amber
- **Target Go-Live:** `24–48 hours after required inputs` (or actual `go_live_at` date when LIVE), notes `Core software: 24–48h • Custom projects: after scope` for complete
- Order chip `NGS-ORD-...` + product name chip
- `[ CONTACT IMPLEMENTATION TEAM ]` → `Link href="/contact-us"`

## 4-Hour Contact Timer

`OrderOnboardingService::formatContactDue` used in both summary and tracker step 02's cyan box: shows `Today, before 12:20 PM` when due today, else date. If `due_at < now && status not in [TEAM_CONTACTED,...LIVE]` → `is_overdue=true` → amber badge `Follow-up required`.

## Checklist & Secure Access

**Checklist:** `TO HELP US COMPLETE YOUR SETUP` — grid `md:grid-cols-2`, per-plan items:
- Base: Company Name, Logo, Employee count, Department structure, Attendance/Leave rules
- Gatepass: Gate locations, Visitor approval flow, Authorized approvers
- Complete: + Domain/hosting details, Brand/content for website/app
Data comes from `onboarding.checklist` (built per canonical slug).

**Secure access note:** Amber box with `ShieldCheck`: "Your implementation representative will guide you through the secure access process. Please do not share passwords via portal text fields." No plaintext password storage.

## Business Team Contact & Support CTA

- **Contact details:** Reuses approved `future.navjyoti@gmail.com`, `+91 84485 55350`, no invented staff.
- **Support CTA:** `NEED HELP WITH YOUR SETUP?` with `[ CONTACT IMPLEMENTATION TEAM ]` (Link) + `[ REQUEST A CALLBACK ]` button.
- **Request Callback:** `handleRequestCallback` posts to `API_CONFIG.ENDPOINTS.CONTACT_SUBMIT` with `intent: "implementation_support"`, `product_slug`, `order_number`, `source_page: "my-products-onboarding"`, `subject: "Implementation Callback — NGS-ORD-..."` → existing `email_queue` → `future.navjyoti@gmail.com`. Prefills from `me.customer`. Shows `Callback requested — our team will contact you within 4 hours.`

## Email After Purchase

**File:** `backend/api/lib/OrderPaidService.php:64-86`
Customer `purchase_access` payload now includes:
```json
what_happens_next: "WHAT HAPPENS NEXT?\n1. Our business team will connect ... within 4 hours (by 22 Aug 2026 • 12:20 PM IST).\n2. ...\n4. Target go-live is 24–48 hours after required inputs, subject to receiving required details.",
business_team_contact_due, target_go_live, onboarding_note
```
Rendered via `EmailService` generic table (still HTML). CTA `VIEW MY PRODUCTS & SETUP STATUS` via `my_products_url`.

**Admin email:** `payment_success_admin` to `future.navjyoti@gmail.com` now includes `NEW CUSTOMER ONBOARDING REQUIRED`, `contact_due`, `target_deployment_window`, `onboarding_status`, `requires_custom_delivery`. For complete package adds `CUSTOM WEBSITE / APP REQUIREMENT REVIEW REQUIRED`.

Verified via `test_onboarding.php`: both customer and admin emails show `contact_due: 22 Aug 2026 • 12:20 PM IST` and `window: 24–48 hours after required inputs`.

## Portal Navigation

- **My Products header nav:** Added `Setup & Onboarding` button (scrolls to `#setup-onboarding` via `scrollToOnboarding`). Original tabs `My Products | Access | Support` preserved; added button between. On mobile, hidden `md:flex` retains clean layout; tracker is vertical so no overflow.
- **Profile dropdown:** Not rebuilt (deferred) — but header nav provides easy return. Documented as future enhancement.
- **Status tracker UX:** Vertical timeline (`border-l`) with 18px circles: `emerald` complete, `amber` current (pulse), `neutral` upcoming. Icons `CheckCircle2`/`Dot`. Text status labels `Complete/Current/Upcoming` alongside subtitle, not color-only. Contrast tested on `slate-950`/`slate-900`. Keyboard accessible (native button/link, not div-only).

## Completed & Custom States

- When `status=LIVE`: summary shows `YOUR SOLUTION IS LIVE`, `Go Live Date: 22 Aug 2026`, tracker all `complete`, core software green.
- Custom website/app cards (`CUSTOM_WEBSITE`/`CUSTOM_APP`) show `REQUIREMENT REVIEW` → `Timeline confirmed after scope review.` No fake 24–48h unless scope fits.

## Backend API

**File:** `backend/api/customer/onboarding.php` (GET, auth-only)
- Uses `CustomerSessionService::getAuthenticatedAccount` → 401 if not signed in.
- Calls `OrderOnboardingService::getForCustomer(accountId)` → only caller's orders.
- Returns safe JSON: `onboarding_public_id`, `order {public_id, order_number, total_paise, product {slug, canonical}}`, `status`, `tracker` (6 steps), `contact {due_at, due_display, is_overdue}`, `timeline`, `timestamps`, `checklist`, `support_note`, `events` (public only). Never returns `notes` private or other customer's data.
- **Authorization test:** `test_onboarding_http.php` — customer A cookie returns 1 record; customer B returns different `order_public_id`; no intersection → `PASS: Customer A cannot see Customer B`. Unauthenticated → `401 UNAUTHORIZED`.

**Customer read-only:** No POST/PUT for status exposed to customer; `updateStatus` is for admin/staff only (future admin panel). Documented.

**Status history:** `order_onboarding_events` logs every transition with `note_public` (auditable journey). `IMPLEMENTATION UPDATES` list renders events.

## Responsive & Accessibility

- Tracker: vertical on all breakpoints (no tiny horizontal overflow). Tested `390,430,768,1024,1280,1440` via `md:grid-cols-2` for summary/checklist, but timeline stays vertical.
- Accessibility: `role="list" aria-label="Onboarding steps"`, `Complete/Current/Upcoming` text + icon + border, not color alone.

## Marketing Popup Suppression

Existing `src/components/BannerPopup.tsx:9` already suppresses on `/my-products`, `/customer`, `/payment`, `/checkout` via `SUPPRESSED_PREFIXES`. Verified after onboarding addition: portal still suppressed, focus on fulfilment.

## Automated Tests

**Script:** `test_onboarding.php` + `test_onboarding_http.php` (cleaned after run)
- ₹15k: `createPaidOrder(hrms-digital-gatepass,1500000)` → onboarding `PAYMENT_CONFIRMED` due +4h, window 24–48h, tracker current=Business Team Contact, checklist 9, email has onboarding section.
- ₹20k: same customer → account reused PASS, onboarding for complete package, checklist includes domain/hosting, admin email has custom flag.
- Status updates: `TEAM_CONTACTED` → `REQUIREMENT_REVIEW` → `SETUP_IN_PROGRESS` → `DEPLOYMENT_IN_PROGRESS` → `LIVE` → tracker all complete, `go_live_at` set.
- Auth: `getForCustomer` for other email returns 1 not 2, no leak.
- Idempotency: second `ensureForOrder` returns same `public_id`.
- HTTP: `GET /api/customer/onboarding.php` with valid `ngspl_customer_session` cookie → 200 with tracker; without → 401; cross-customer isolation PASS.
- Existing harness `payment-qa-harness.php` still 16 PASS, health `ALL CHECKS PASSED`.

## Plan Flows Verified

- **₹15k (hrms-digital-gatepass):** `core 24–48h` path, no custom projects, portal shows HRMS+Gate Pass detail box, checklist 9.
- **₹20k (complete-digital-package):** Core vs Custom split, custom cards `REQUIREMENT REVIEW` in portal, no misleading 24–48h for custom.

## GoDaddy Compatibility

- Migration `025` is idempotent `IF NOT EXISTS`.
- `NEXT_PUBLIC_API_BASE_URL` uses `localhost:8000` dev / `https://navjyotitechnologies.com/api` prod (no hardcoded port). `BOOTSTRAP` CORS dynamic via `DEV_ALLOWED_ORIGINS`.

## Files Changed / Created

- Created: `backend/database/migrations/025_create_order_onboarding.sql`, `backend/api/lib/OrderOnboardingService.php`, `backend/api/customer/onboarding.php`
- Modified: `backend/api/lib/OrderPaidService.php` (onboarding ensure + email payload), `src/config/api.ts` (CUSTOMER_ONBOARDING), `src/app/my-products/MyProductsClient.tsx` (tracker, summary, plan-specific, checklist, support, auth, responsive), `backend/database/schema.sql` (append 025).

## How to Test

```bash
# Health
php scripts/payment-health-check.php
# QA
php scripts/payment-qa-harness.php
# Onboarding direct
php test_onboarding.php  # (then remove)
# HTTP (with running php -S localhost:8000)
curl -H "Cookie: ngspl_customer_session=<rawToken>" http://localhost:8000/api/customer/onboarding.php
```

Frontend: sign in via magic link → `/my-products` → scroll to `YOUR SETUP & ONBOARDING JOURNEY` → verify 4h due, 24–48h window, tracker, checklist, callback.

## Final Acceptance Checklist

- [x] Onboarding section exists in My Products.
- [x] Customer clearly understands what happens after purchase.
- [x] Payment Confirmation shown (step1 complete).
- [x] Business Team contact within 4 hours shown (step2 with due_display).
- [x] Requirement Review shown.
- [x] Setup & Customization shown.
- [x] Deployment shown.
- [x] Go Live target 24–48 hours shown appropriately (step6, window text).
- [x] 24–48h wording conditional on required information/configuration.
- [x] Complete custom website/app not falsely guaranteed in 24–48h (split core vs custom, amber box).
- [x] ₹15k plan-specific onboarding.
- [x] ₹20k separates core from custom projects.
- [x] Onboarding status comes from backend (order_onboarding).
- [x] Customer cannot modify status (no endpoint, read-only).
- [x] Customer A cannot see Customer B onboarding (service + HTTP 401/PASS).
- [x] Email includes onboarding expectations (customer + admin with due/window).
- [x] Admin receives onboarding notification (payment_success_admin with contact_due).
- [x] Mobile layout works (vertical timeline).
- [x] Existing product cards remain intact (enhanced with Implementation line).
```


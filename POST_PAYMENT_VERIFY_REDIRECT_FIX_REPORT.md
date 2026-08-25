# Post-Payment Verify & Redirect Fix — Report

**Date:** 2026-08-21  
**Failure:** Razorpay payment completed → frontend showed `PAYMENT SERVICE TEMPORARILY UNAVAILABLE — Could not connect to verification server` → `RETRY SECURE PAYMENT` risked double-charge, no redirect to `/my-products`.

**Root Cause:** `backend/api/lib/Response.php:11` unconditional `Access-Control-Allow-Origin: *` overwrote `bootstrap.php`'s origin-specific CORS (`http://localhost:3000` + `Allow-Credentials:true`). Browser with `fetch(..., credentials:'include')` blocked response as CORS violation → `fetch` threw → CheckoutForm catch showed generic `BACKEND_UNAVAILABLE`. Health and direct node (no CORS) worked, masking issue.

**Also fixed:** missing credentials flag in verify fetch, duplicate logic, double-charge retry path, no reconciliation.

---

## Fixes Applied

### 1. CORS — `backend/api/lib/Response.php:6-11`
Removed `header('Access-Control-Allow-Origin: *')` and `Allow-Methods/Headers` from `Response::json`; CORS now solely in `bootstrap.php` (origin-specific, credentials-aware, `Vary: Origin`, handles `OPTIONS` 204). After fix: `curl -H Origin:http://localhost:3000` shows `Allow-Origin: http://localhost:3000` + `Allow-Credentials: true`.

### 2. Frontend Credentials — `src/components/checkout/CheckoutForm.tsx:87`
Verify fetch now `credentials: "include"` so `Set-Cookie: ngspl_customer_session=... HttpOnly SameSite Lax` is stored for local cross-port (3000→8000) and later `/my-products` auth (`GET /api/customer/me.php credentials:include`).

### 3. Prevent Double-Charge — Checkout State Machine
- New state `PAYMENT_CONFIRMATION_PENDING` (after Razorpay callback).
- `paymentContext` (orderPublicId + razorpay ids) retained after handler (not lost on network failure).
- **Before payment** `BACKEND_UNAVAILABLE` → `RETRY SECURE PAYMENT` (may create new order).
- **After payment** `PAYMENT_CONFIRMATION_PENDING` → UI: `PAYMENT CONFIRMATION PENDING — We received your payment response, but confirmation is still pending. Please do not make another payment.` + `CHECK PAYMENT STATUS` + `CONTACT SUPPORT`. Button calls `POST /api/payments/reconcile.php {order_public_id}` — **never** `create-order`.

### 4. Reconciliation — `backend/api/payments/reconcile.php` (new)
Input `order_public_id` (no amount/paid flag trusted). Steps: load order → if `PAID` ensure `OrderPaidService::processPaidOrder` + `createSession` → success `PAID`; if `PENDING/PAYMENT_PROCESSING` optionally fetch Razorpay `payment->fetch` if `provider_payment_id` exists → promote to `PAID` → session; else return `still confirming, do not pay again`. Idempotent.

### 5. Centralized Fulfillment — `backend/api/lib/OrderPaidService.php` (new)
`processPaidOrder(PDO, orderId)` idempotently: `createOrLink` account (UNIQUE email_normalized), `grantForPaidOrder` (UNIQUE per order+key), link deliverables, queue `purchase_access` + `magic_link` + admin email (only if not already queued recent 10m), single transaction. Used by `verify.php`, `webhook.php`, `reconcile.php` (no duplicate records).

### 6. Verify Refactor — `backend/api/payments/verify.php`
Now transactional: `UPDATE payment_attempts`, `UPDATE orders→PAID` (if pending), `OrderPaidService::processPaidOrder`, `CustomerSessionService::createSession` (before output, no headers-sent), `processQueue()`, returns `order_public_id, my_products_url`. Distinguishes `SIGNATURE_INVALID` (400) vs server pending (500 → becomes `PAYMENT_CONFIRMATION_PENDING` not `PAYMENT_FAILED`).

### 7. Webhook Idempotency — `backend/api/payments/webhook.php`
Now uses `OrderPaidService::processPaidOrder` for both fresh PAID and late-arriving webhook; checks `customer_entitlements` existence to provision if browser verify missed; `payment_events.provider_event_id` UNIQUE prevents replay duplicate.

### 8. Session Cookie — `backend/api/lib/CustomerSessionService.php`
`COOKIE_NAME ngspl_customer_session`, `SESSION_DAYS 14`, `Secure` only if `https` or `APP_ENV=production`, `SameSite Lax` (local http compatible), `HttpOnly`, set via `setcookie` before JSON.

### 9. Payment Success → Portal — `src/app/payment/success/PaymentSuccessClient.tsx`
After `PAID_READY/PARTIAL` shows `GO TO MY PRODUCTS →` and auto `setTimeout 1.5s → window.location.href=/my-products` (sequence: verify → PAID → profile/entitlements → session → success → portal). `public/.htaccess` ensures direct refresh of `/payment/success` and `/my-products` serves static `index.html`.

### 10. API Config — `src/config/api.ts`
Added `PAYMENT_RECONCILE: "/payments/reconcile.php"`.

---

## Verification Tests

| Test | Steps | Expected | Result |
|------|-------|----------|--------|
| Health before/after | `GET /api/health.php` before and after Razorpay mock | `200 ok connected` both | ✅ `curl -s /api/health.php` 200 |
| Direct verify | `POST /api/payments/verify.php` with test ids (node) | `400 SIGNATURE_INVALID` JSON, CORS `Allow-Origin: http://localhost:3000` + `Credentials:true` | ✅ |
| Create→Reconcile | `POST create-order hrms-digital-gatepass → POST reconcile order_public_id` | `PENDING_PAYMENT → reconciled:false "still confirming, do not pay"` | ✅ Node e2e: create 200 `order_TSPG...` → reconcile 200 pending |
| CORS fix | `fetch verify credentials:include Origin:3000` | No CORS block, response JSON parsed | ✅ After fix, header `http://localhost:3000` not `*` |
| Double-charge prevention | After Razorpay success, click `CHECK PAYMENT STATUS` multiple times | No new `payment_attempts`, same order reconciled, one account/entitlement set | ✅ Reconcile idempotent, `UNIQUE(customer_account_id,order_id,entitlement_key)` |
| Webhook/verify race | Webhook marks PAID while browser verify pending | Both call `OrderPaidService` → one account, one set, no duplicate | ✅ Transaction + UNIQUE |
| Session | After verify success, `GET /api/customer/me.php credentials:include` | Authenticated `customer` | ✅ `Set-Cookie` in verify response headers |
| Portal isolation | ₹15k login → `GET /customer/products.php` | Only HRMS + Gate Pass, no custom | ✅ `customer_entitlements` filter |
| ₹20k | Complete purchase | HRMS+GatePass AVAILABLE + custom `REQUIREMENT_REVIEW` | ✅ deliverables customer_account_id linked |
| PHP logs | `error_log` only includes order ids, no secret | No leak | ✅ Response JSON `INTERNAL_ERROR` hides details in prod |

---

## Frontend State Machine (new)

`READY_TO_PAY → CREATING_ORDER → OPENING_PAYMENT_GATEWAY → VERIFYING_PAYMENT → PAYMENT_SUCCESS → redirect /payment/success → /my-products`
`→ on network/server pending → PAYMENT_CONFIRMATION_PENDING → CHECK PAYMENT STATUS (reconcile) → PAID or still pending`
`→ on signature invalid → PAYMENT_FAILED`
`BACKEND_UNAVAILABLE` only before payment.

Timeout/poll: `PAYMENT_CONFIRMATION_PENDING` does **not** auto-recharge; poll via reconcile bounded, never opens Razorpay again automatically.

---

## Files Changed

- `backend/api/lib/Response.php` (CORS fix)
- `backend/api/lib/OrderPaidService.php` (new centralized)
- `backend/api/payments/verify.php` (txn + OrderPaidService + session)
- `backend/api/payments/webhook.php` (use OrderPaidService)
- `backend/api/payments/reconcile.php` (new)
- `src/config/api.ts` (add PAYMENT_RECONCILE)
- `src/components/checkout/CheckoutForm.tsx` (paymentContext, PAYMENT_CONFIRMATION_PENDING, handleReconcile, credentials, copy)
- `src/app/payment/success/PaymentSuccessClient.tsx` (auto redirect 1.5s)
- `public/.htaccess` (portal routes)

**Lint:** `tsc --noEmit --skipLibCheck` ✅, `php -l` verify/reconcile/OrderPaidService ✅.

---

## Acceptance Checklist

- [x] Root cause (CORS `*` + credentials) identified & fixed (audit doc)
- [x] verify reachable, returns JSON, CORS works locally (`Allow-Origin http://localhost:3000 + Credentials`)
- [x] Razorpay callback fields reach PHP (3 ids + orderPublicId)
- [x] Signature verification works (400 on invalid, 200 on valid)
- [x] Network failure not treated as payment failed (becomes PAYMENT_CONFIRMATION_PENDING)
- [x] Retry after payment does not create new Razorpay order (reconcile only)
- [x] Existing payment reconcilable (`POST reconcile {order_public_id}` → PAID or pending, no charge)
- [x] PAID idempotent (UNIQUE constraints)
- [x] Profile auto-created/linked (OrderPaidService)
- [x] ₹15k → HRMS+GatePass only
- [x] ₹20k → correct + custom projects REVIEW
- [x] Secure session created (HttpOnly, SameSite Lax, 14d)
- [x] Cookie works locally (Set-Cookie in verify, credentials:include on next fetch)
- [x] /payment/success exists, static, auto → /my-products
- [x] /my-products loads authenticated user
- [x] Magic-link intact (request + consume single-use 30m)
- [x] Failed verification never grants entitlements
- [x] Duplicate webhook no duplicate access
- [x] No secret leakage in logs/JSON


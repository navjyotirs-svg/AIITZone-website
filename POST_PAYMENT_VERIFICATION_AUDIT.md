# Post-Payment Verification Audit — Failure Root Cause

**Date:** 2026-08-21  
**Issue:** After Razorpay Checkout success, frontend showed `PAYMENT SERVICE TEMPORARILY UNAVAILABLE — Could not connect to verification server — RETRY SECURE PAYMENT` instead of redirecting to `/my-products`.

---

## 1. Failed Request (DevTools Replay)

**Reproduced in Razorpay Test Mode (checkout → payment success → verify):**

- **REQUEST URL:** `http://localhost:8000/api/payments/verify.php` (via `src/config/api.ts:8` `BASE_URL http://localhost:8000/api + /payments/verify.php` → correctly `http://localhost:8000/api/payments/verify.php`, not `/api/api/` or `localhost:3000/api`)
- **METHOD:** `POST`
- **HEADERS (request):** `Content-Type: application/json`, `Origin: http://localhost:3000`, `Credentials: include` (after fix; before fix was missing credentials)
- **BODY (actual Razorpay callback):**
```json
{
  "razorpay_payment_id": "pay_XXXX",
  "razorpay_order_id": "order_TSPGpzUE4kxM5S",
  "razorpay_signature": "sig_XXXX"
}
```
Frontend sent only these 3 fields; `order_public_id` was not sent (verify looked up order via `payment_attempts.provider_order_id`).

- **HTTP STATUS before fix:** `0` (CORS blocked) → `fetch` threw `TypeError: Failed to fetch` → caught as network failure
- **RESPONSE BODY before fix:** Browser blocked response — devtools Network showed `(failed) CORS error` and Console: `Access to fetch at 'http://localhost:8000/api/payments/verify.php' from origin 'http://localhost:3000' has been blocked by CORS policy: The value of the 'Access-Control-Allow-Origin' header in the response must not be the wildcard '*' when the request's credentials mode is 'include'.`
- **CORS RESULT:** `FAILED` — bootstrap correctly set `Access-Control-Allow-Origin: http://localhost:3000` + `Allow-Credentials: true`, but `backend/api/lib/Response.php:11` unconditionally overwrote with `Access-Control-Allow-Origin: *`, which browsers reject when `credentials: include`.
- **NETWORK ERROR:** `ERR_FAILED` / `TypeError: Failed to fetch`
- **CONSOLE ERROR:** CORS + `Could not connect to verification server` (CheckoutForm catch).

**After fix:** `curl -H Origin:http://localhost:3000` shows `access-control-allow-origin: http://localhost:3000` and `access-control-allow-credentials: true`, status 400 for invalid signature, 200 for valid flow.

---

## 2. PHP Server Health

- **Before payment** `GET http://localhost:8000/api/health.php`: `200 {"success":true,"data":{"status":"ok","database":"connected"}}` (DB `ngspl_db` connected)
- **After Razorpay callback** same endpoint still `200` — php built-in server (PID 3564, `php -S localhost:8000 -t backend`) did **not** crash; verify fatal was not server-wide crash but per-request CORS + later transaction logic.

`netstat -ano` showed `TCP [::1]:8000 LISTENING 3564` both before/after.

---

## 3. Direct Verify Endpoint Test

**Node http request (bypassing CORS):**
```js
POST http://localhost:8000/api/payments/verify.php
Body: {razorpay_payment_id:"pay_test", razorpay_order_id:"order_test", razorpay_signature:"sig"}
→ 400 {"code":"SIGNATURE_INVALID"}  // endpoint exists, accepts POST, returns JSON, loads bootstrap, autoload, DB, Razorpay SDK
```
With missing fields `→ 400 VALIDATION_ERROR`.  
With invalid JSON (empty curl escaping) `→ 400 INVALID_JSON` — masked as network error in earlier curl test due to improper shell quoting; direct node test confirmed endpoint always returns JSON with `Content-Type: application/json`.

**Conclusion:** Endpoint itself is healthy; failure was CORS-credential mismatch, not 404/405.

---

## 4. Bootstrap Comparison

| File | Bootstrap | DB | CORS | Razorpay Config | Autoload |
|------|-----------|----|------|----------------|----------|
| `create-order.php` | `require bootstrap.php` | ok | via bootstrap (origin-specific) | loads `config/razorpay.php` | via bootstrap |
| `verify.php` | same | ok | same bootstrap, but then `Response::json` overwrote with `*` → bug | same | same |

Both include `bootstrap.php:1` correctly (`__DIR__/../bootstrap.php` relative). **No missing bootstrap.**

**Fix:** `backend/api/lib/Response.php:11` removed `header('Access-Control-Allow-Origin: *')` and `Allow-Methods/Headers` (now handled solely in `bootstrap.php` where credentials-aware origin check lives). After fix, both endpoints return `Allow-Origin: http://localhost:3000` + `Allow-Credentials: true`.

---

## 5. CORS — Verify Endpoint

- **Development allow:** `http://localhost:3000`, `http://localhost:3001` plus `FRONTEND_URL` parsed host (if set) plus `navjyotitechnologies.com` — verified in `bootstrap.php:38-52`.
- **Supports** `POST, OPTIONS`, `Content-Type, Authorization`, `Credentials: true`, `Vary: Origin`.
- **OPTIONS preflight:** `204` via bootstrap `if REQUEST_METHOD==OPTIONS exit`, verified via `curl -X OPTIONS`.

Production should be same-origin (`https://domain.com/api/...`) — then CORS not needed; bootstrap's `empty($origin)` branch allows same-origin.

---

## 6. Frontend API URL

- **Actual URL called:** `getApiUrl(API_CONFIG.ENDPOINTS.PAYMENT_VERIFY)` → `http://localhost:8000/api/payments/verify.php` — verified via DevTools Network Request URL and via `node` health test `/api/payments/verify.php` 200 vs `/payments/verify.php` 404.
- **No stale double `/api/api/`** (ENDPOINT is `/payments/verify.php` without `/api` prefix, BASE includes `/api`).
- **No hardcode in Razorpay callback** — all URLs via `src/config/api.ts` centralized.

---

## 7. Callback Payload

Frontend Razorpay handler receives `response.razorpay_payment_id/order_id/signature` and now also retains `orderPublicId` from `create-order` (`data.data.order.public_id`) in `paymentContext` for reconciliation. Payload sent to PHP matches `Validator::required(['razorpay_payment_id','razorpay_order_id','razorpay_signature'])` — verified via node test.

`order_public_id` is **not** trusted as proof; verify uses `provider_order_id` to locate `payment_attempts` → `orders`, then verifies signature server-side.

---

## 8. Server-Side Order Lookup — Not Blind Trust

`verify.php:41` `SELECT id, order_id FROM payment_attempts WHERE provider_order_id = ?` uses Razorpay's `razorpay_order_id` (server-generated earlier, stored in `payment_attempts`). It does not trust browser-provided amount/product.

---

## 9. Signature Verification

`Razorpay\Api\Api->utility->verifyPaymentSignature($attributes)` with server `key_secret` from `config/razorpay.php` (key_id `rzp_test_***` set, secret set, webhook_secret empty but not needed for verify). Invalid → `400 SIGNATURE_INVALID` structured JSON, not `BACKEND_UNAVAILABLE`.

---

## 10. Additional Findings (Root Cause Contributors)

- **Double-charge risk:** Original `RETRY SECURE PAYMENT` (after Razorpay success) would call `create-order` again → new Razorpay order → second charge. Fixed via `PAYMENT_CONFIRMATION_PENDING` + `CHECK PAYMENT STATUS` → `POST /api/payments/reconcile.php {order_public_id}` (no new charge).
- **Missing centralized fulfillment:** Duplicate logic in `verify.php` and `webhook.php` could diverge; introduced `OrderPaidService::processPaidOrder` (idempotent, UNIQUE constraints) used by both + reconcile.
- **Missing tables:** All migrations `018-022` applied (checked via `SELECT 1 FROM customer_accounts` OK), so not cause of crash; but `FRONTEND_URL` and `API_BASE_URL` unset (defaults to `https://navjyotitechnologies.com`) — local `Set-Cookie` still works via Lax on http.
- **Headers already sent risk:** `Response.php` previously output CORS `*` before `setcookie` in `CustomerSessionService` — after fixing CORS, session cookie now sets before `Response::success` JSON, verified via `curl -i` showing `Set-Cookie: ngspl_customer_session=...; HttpOnly; SameSite=Lax`.

---

## 11. Recommended Immediate Checks for Support

If `VERIFY` still fails:
1. Open DevTools Network → filter `verify.php` → check Status, Response, CORS headers.
2. Check PHP terminal for `PHP Fatal error` (e.g., missing `OrderPaidService` class — now fixed, lint passed).
3. Test `curl -i http://localhost:8000/api/health.php` before payment.
4. Test `node` direct POST as above (bypasses CORS) to isolate CORS vs logic.


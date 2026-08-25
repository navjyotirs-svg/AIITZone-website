# PAYMENT_TRACE_20000.md — Complete Digital Package ₹20,000 (§5)

> Identical infrastructure to 15000 trace except product/price/entitlement mapping.

| Stage | Value / Source | Evidence |
|-------|---------------|----------|
| Frontend product slug (incoming) | `complete-digital`, `complete-digital-package`, or `complete-digital-business-package` → all resolve to canonical `complete-digital-package` | `checkoutProductResolver.ts:32-35` + `create-order.php:27-30` |
| Canonical backend slug | `complete-digital-package` | `create-order.php:35` |
| MySQL `products` row | `slug=complete-digital-package`, `pricing_type=FIXED`, `price_amount_paise=2000000`, `is_active=TRUE` | `schema.sql:164` |
| Amount resolution | `amountPaise = 2000000` | `create-order.php:52` |
| Tax / total | `tax=0`, `total=2000000` | `create-order.php:62-67` FIXED |
| `orders` row | `public_id=UUID`, `order_number=NGS-ORD-...`, `subtotal=2000000`, `total=2000000`, `status=PENDING_PAYMENT` | `create-order.php:113-123` |
| `order_items` | `product_slug_snapshot=complete-digital-package`, `unit=2000000`, `line_total=2000000` | `create-order.php:127-134` |
| Razorpay order | `amount=2000000`, `receipt=order_number` → `order_xxx` | `create-order.php:153-163` |
| `payment_attempts` | `amount=2000000`, `provider_order_id=order_xxx` | `create-order.php:172-180` |
| create-order response | `{ order:{public_id:UUID, amount_paise:2000000}, razorpay:{order_id:order_xxx, amount:2000000, key:rzp_test_...}}` | `create-order.php:187-202` |
| Frontend storage | `local_order_public_id=UUID` vs `razorpay_order_id=order_xxx` | `CheckoutForm.tsx:126-129` |
| Razorpay callback | `pay_xxx`, `order_xxx`, signature | `CheckoutForm.tsx:134-142` |
| Verify request | `POST verify.php` with `local_order_public_id=UUID` + razorpay triple, credentials include | `CheckoutForm.tsx:145-151` |
| verify.php | Same checks as 15k: HMAC, attempt lookup, local order match, OrderPaidService | `verify.php:19-90` |
| Order status | `PAID` | `verify.php:57` |
| OrderPaidService | Same idempotent account + entitlements + emails | `OrderPaidService.php` |
| Entitlements granted | `PRODUCT_ASSET_MAP[complete-digital-package] = [HRMS_PACKAGE, GATEPASS_PACKAGE]` → 2 entitlements `AVAILABLE` (same base as 15k) | `Fulfillment.php:15` |
| Deliverables (difference) | `PRODUCT_DELIVERABLE_MAP[complete-digital-package] = [Custom Website/Web App (CUSTOM_WEBSITE), Custom Application (CUSTOM_APPLICATION)]` → 2 `order_deliverables` rows status `REQUIREMENT_REVIEW` | `Fulfillment.php:23-35` + `ensureEntitlements:78-92` |
| Customer account | Reused if same email (no duplicate) | `CustomerAccountService.php:44-52` |
| Session cookie | Same `ngspl_customer_session` | `CustomerSessionService.php` |
| Success URL | `/payment/success?order=UUID` | `CheckoutForm.tsx:159` |
| Success page | `fulfillment.php?order=UUID` returns `status:PAID`, `entitlements[2 AVAILABLE]`, `deliverables[2 REQUIREMENT_REVIEW]` with UI showing HRMS + Gate Pass + Custom Website + Custom App in preparation | `fulfillment.php:166-211` |
| My Products | Shows HRMS, Gate Pass **both** available downloads **plus** Custom Website project (REQUIREMENT_REVIEW) and Custom App project (REQUIREMENT_REVIEW) | fulfillment deliverables UI |
| Comparison to 15k flow | Infrastructure identical; only `product`, `price` (1500000 vs 2000000), and `entitlement mapping + deliverables` differ; single `OrderPaidService` used by all entry points (verify, webhook, reconcile) | `Fulfillment.php` maps |

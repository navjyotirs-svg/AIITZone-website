# PAYMENT_TRACE_15000.md — HRMS + Digital Gate Pass ₹15,000 (§4)

> No mocked values allowed. Traced through code + DB schema + config.

| Stage | Value / Source | Evidence |
|-------|---------------|----------|
| Frontend product slug (incoming) | `hrms-digital-gatepass` (canonical) | `src/lib/checkoutProductResolver.ts:28-32` alias `hrms-gatepass` → `hrms-digital-gatepass`; `src/components/checkout/CheckoutForm.tsx:55` `getCanonicalSlugForPackage` |
| Canonical backend slug | `hrms-digital-gatepass` | `backend/api/payments/create-order.php:26-35` `$slugAliases` same map; logs `incoming=... resolved=...` |
| MySQL `products` row | `id=?`, `slug=hrms-digital-gatepass`, `pricing_type=FIXED`, `price_amount_paise=1500000`, `is_active=TRUE` | `backend/database/schema.sql:162` seed fixed (post-hardening) |
| Amount resolution | `amountPaise = price_amount_paise = 1500000` | `create-order.php:52-53` FIXED path |
| Tax / total | `tax=0`, `total=1500000` (FIXED inclusive) | `create-order.php:62-67` FIXED branch no GST add |
| `orders` row | `public_id=UUID`, `order_number=NGS-ORD-YYYYMMDD-XXXX`, `customer_id`, `subtotal=1500000`, `tax=0`, `total=1500000`, `status=PENDING_PAYMENT`, `configuration_json={}` | `create-order.php:113-123` |
| `order_items` row | `product_id`, `product_slug_snapshot=hrms-digital-gatepass`, `unit=1500000`, `quantity=1`, `line_total=1500000` | `create-order.php:127-134` |
| Razorpay order | `receipt=order_number`, `amount=1500000`, `currency=INR`, `notes.public_id`, `notes.product` → returns `provider_order_id=order_xxx` | `create-order.php:153-163` `Api->order->create` |
| `payment_attempts` | `public_id=UUID`, `provider=RAZORPAY`, `provider_order_id=order_xxx`, `amount=1500000`, `status=CREATED` | `create-order.php:172-180` |
| create-order response | `{ success:true, data:{ order:{public_id, order_number, amount_paise:1500000, currency:INR}, razorpay:{key:rzp_test_..., order_id:order_xxx, amount:1500000}}}` | `create-order.php:187-202` |
| Frontend storage | `local_order_public_id = data.order.public_id` (UUID) separate from `razorpay_order_id = order_xxx` | `CheckoutForm.tsx:126-129` `paymentContext` |
| Razorpay Checkout callback | `razorpay_payment_id=pay_xxx`, `razorpay_order_id=order_xxx`, `razorpay_signature=HMAC` | `CheckoutForm.tsx:134-142` handler |
| Verify request | `POST /payments/verify.php` body `{ local_order_public_id:UUID, razorpay_payment_id, razorpay_order_id, razorpay_signature }` `credentials:include` | `CheckoutForm.tsx:145-151` |
| verify.php checks | 1) validate fields, 2) verify HMAC via `Api->utility->verifyPaymentSignature`, 3) lookup attempt by `provider_order_id`, 4) **compare** `local_order.public_id` order_id match, 5) mark `PAID`, 6) `OrderPaidService::processPaidOrder` | `verify.php:19-62` |
| Order status after verify | `orders.status=PAID` | `verify.php:57` |
| OrderPaidService | `createOrLinkFromPaidOrder` (reuse by email_normalized), `grantForPaidOrder`, queue `purchase_access` + `magic_link` + `payment_success_admin` | `OrderPaidService.php:23-82` |
| Entitlements granted | `PRODUCT_ASSET_MAP[hrms-digital-gatepass] = [HRMS_PACKAGE, GATEPASS_PACKAGE]` → 2 `order_entitlements` rows status `AVAILABLE` | `Fulfillment.php:12` |
| Deliverables | **0** (only complete package has deliverables) | `Fulfillment.php:23-31` none for this slug |
| Customer account | `customer_accounts` row by `email_normalized`, status `ACTIVE` | `CustomerAccountService.php:22-71` |
| Session cookie | `Set-Cookie: ngspl_customer_session=rawToken; HttpOnly; Path=/; SameSite=Lax; Secure depends on env` | `CustomerSessionService.php:62-99` `createSession` |
| Success URL | `/payment/success?order=REAL_PUBLIC_UUID` (never mock) | `CheckoutForm.tsx:159` after verify success |
| Success page data source | `GET /orders/fulfillment.php?order=UUID` | `PaymentSuccessClient.tsx:112` |
| Fulfillment response for PAID | `order { order_number, status:PAID, product:{slug:hrms-digital-gatepass}, amount:1500000 }, entitlements[2: HRMS, Gate Pass AVAILABLE with download tokens], deliverables[]` | `fulfillment.php:97-211` |
| My Products | `GET /customer/products.php` returns only HRMS + Gate Pass (no custom website/app) | portal filter by entitlements; `Fulfillment` map ensures only 2 assets |
| Header session | `GET /customer/me.php` via `CustomerSessionService::getAuthenticatedAccount` returns account | session cookie `credentials:include` |
| Email queue | `email_queue` rows: `purchase_access` to customer, `magic_link`, `payment_success_admin` to `future.navjyoti@gmail.com` | `OrderPaidService.php:66-81` |

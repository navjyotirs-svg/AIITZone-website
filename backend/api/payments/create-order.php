<?php
// backend/api/payments/create-order.php
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\Security;
use Razorpay\Api\Api;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$payload = Validator::getJsonPayload();

// ---------------------------------------------------------
// PHASE 10: LIVE BUY BUTTON GATE
// ---------------------------------------------------------
$mode = $_ENV['RAZORPAY_MODE'] ?? 'test';
$isPubliclyEnabled = ($_ENV['PAYMENTS_PUBLICLY_ENABLED'] ?? 'false') === 'true';

$isTestEmail = isset($payload['email']) && strtolower(trim($payload['email'])) === 'test@ngspl.com';

if ($mode === 'live' && !$isPubliclyEnabled && !$isTestEmail) {
    Response::error(
        'PAYMENTS_NOT_ENABLED',
        'Secure payment is temporarily unavailable while we configure the system. Please request pricing or contact support.',
        403
    );
}

$missing = Validator::required($payload, ['name', 'email', 'mobileNumber', 'product_slug', 'configuration']);
if (!empty($missing)) {
    Response::error('VALIDATION_ERROR', 'Missing required fields: ' . implode(', ', $missing), 400);
}

try {
    $db = Database::getConnection();

    // Normalize frontend slugs to canonical DB slugs (handle businessPackages alias)
    // Centralized alias map — single source for frontend → MySQL canonical
    $slugAliases = [
        'complete-digital-business-package' => 'complete-digital-package',
        'complete-digital' => 'complete-digital-package',
        'complete-digital-package' => 'complete-digital-package',
        'hrms-gatepass' => 'hrms-digital-gatepass',
        'hrms-digital-gatepass' => 'hrms-digital-gatepass',
        'hrms-package' => 'hrms-package',
    ];
    $incomingSlug = $payload['product_slug'];
    $canonicalSlug = $slugAliases[$incomingSlug] ?? $incomingSlug;
    
    // 1. Resolve and Validate Product Pricing
    $stmt = $db->prepare("SELECT id, name, pricing_type, price_amount_paise, minimum_amount_paise, is_active FROM products WHERE slug = ? AND is_active = TRUE");
    $stmt->execute([$canonicalSlug]);
    $product = $stmt->fetch();
    // Debug instrumentation (no secrets) — helps diagnose slug mapping
    error_log(sprintf("[create-order] incoming=%s resolved=%s found=%s pricing=%s amount=%s active=%s", $incomingSlug, $canonicalSlug, $product ? "YES" : "NO", $product['pricing_type'] ?? "null", $product['price_amount_paise'] ?? "null", isset($product['is_active']) ? ($product['is_active'] ? "YES" : "NO") : "null"));
    // Keep canonical for storage but preserve original for snapshot if needed
    $payload['product_slug'] = $canonicalSlug;
    
    if (!$product) {
        Response::error('INVALID_PRODUCT', 'Product not found or unavailable.', 400);
    }
    
    // Determine payable amount in paise – FIXED uses price_amount_paise, RANGE uses minimum
    $amountPaise = null;
    if ($product['pricing_type'] === 'FIXED' && $product['price_amount_paise']) {
        $amountPaise = (int)$product['price_amount_paise'];
    } elseif ($product['pricing_type'] === 'RANGE' && $product['minimum_amount_paise']) {
        $amountPaise = (int)$product['minimum_amount_paise'];
    }
    
    if (!$amountPaise) {
        Response::error('PRICE_NOT_RESOLVABLE', 'This configuration requires custom pricing approval. Please submit a Pricing Request instead.', 422);
    }
    
    // For FIXED package prices (₹15k, ₹20k) treat price_amount_paise as final inclusive total (no extra GST add)
    if ($product['pricing_type'] === 'FIXED') {
        $taxPaise = 0;
        $totalPaise = $amountPaise;
    } else {
        $taxPaise = (int)round($amountPaise * 0.18);
        $totalPaise = $amountPaise + $taxPaise;
    }

    // --- TEMPORARY TEST OVERRIDE FOR LIVE PAYMENT TESTING ---
    if (strtolower(trim($payload['email'])) === 'test@ngspl.com') {
        $amountPaise = 100;
        $taxPaise = 0;
        $totalPaise = 100; // 1 INR total
    }
    // --------------------------------------------------------

    // Safely encode configuration – never cast array to string (fixes previous Array to string conversion)
    $configValue = $payload['configuration'];
    if (!is_array($configValue) && !is_object($configValue)) {
        $configValue = [];
    }
    $configJson = json_encode($configValue, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($configJson === false) {
        error_log("[create-order] config json_encode failed: " . json_last_error_msg());
        $configJson = json_encode(new stdClass());
    }
    // Ensure JSON is object-like for empty: encode as {} if empty array originally was {}
    if ($configJson === '[]' && is_array($configValue) && empty($configValue)) {
        // Keep as [] – both valid JSON, but normalize to {} for consistency if needed
        // Leave as [] – MySQL JSON accepts both; frontend sends {} which decodes to [] in PHP – acceptable
    }

    error_log(sprintf("[create-order] product=%s price=%d total=%d config=%s", $canonicalSlug, $amountPaise, $totalPaise, substr($configJson,0,200)));

    // 2. Create or Find Customer – inside transaction for atomicity
    $db->beginTransaction();
    try {
        $email = Security::sanitizeText($payload['email']);
        $stmt = $db->prepare("SELECT id FROM customers WHERE email = ? LIMIT 1");
        $stmt->execute([$email]);
        $customerId = $stmt->fetchColumn();
        
        if (!$customerId) {
            $publicId = Security::generateUuid();
            $stmt = $db->prepare("
                INSERT INTO customers (public_id, name, email, phone, company, city, state, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            ");
            $stmt->execute([
                $publicId,
                Security::sanitizeText($payload['name']),
                $email,
                Security::sanitizeText($payload['mobileNumber']),
                Security::sanitizeText($payload['organisation'] ?? null),
                Security::sanitizeText($payload['city'] ?? null),
                Security::sanitizeText($payload['state'] ?? null)
            ]);
            $customerId = $db->lastInsertId();
            error_log("[create-order] customer=created id=$customerId");
        } else {
            error_log("[create-order] customer=reused id=$customerId");
        }
        
        // 3. Create Local Order – short safe receipt, never use full description
        $orderPublicId = Security::generateUuid();
        $orderNumber = Security::generateReference('NGS-ORD');
        
        $stmt = $db->prepare("
            INSERT INTO orders (public_id, order_number, customer_id, subtotal_paise, tax_paise, total_paise, status, configuration_json, source, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, 'PENDING_PAYMENT', ?, 'WEB_CHECKOUT', NOW(), NOW())
        ");
        $stmt->execute([
            $orderPublicId, $orderNumber, $customerId, $amountPaise, $taxPaise, $totalPaise, $configJson
        ]);
        $orderId = $db->lastInsertId();
        error_log("[create-order] order=ok id=$orderId public_id=$orderPublicId number=$orderNumber");
        
        // 4. Create Order Items – explicit unit/total, quantity 1, safe snapshots
        $stmt = $db->prepare("
            INSERT INTO order_items (order_id, product_id, product_slug_snapshot, product_name_snapshot, configuration_json, unit_amount_paise, quantity, line_total_paise, created_at)
            VALUES (?, ?, ?, ?, ?, ?, 1, ?, NOW())
        ");
        $stmt->execute([
            $orderId, $product['id'], $payload['product_slug'], $product['name'], $configJson, $amountPaise, $amountPaise
        ]);
        error_log("[create-order] order_item=ok order_id=$orderId product_id={$product['id']}");

        $db->commit();
    } catch (\Exception $txe) {
        if ($db->inTransaction()) $db->rollBack();
        error_log("[create-order] transaction failed: " . $txe->getMessage());
        Response::error('ORDER_CREATION_FAILED', 'Unable to create order. Please try again.', 500);
    }
    
    // 5. Create Razorpay Order – outside transaction so local order persists for retry/reconcile
    $rzpConfig = require __DIR__ . '/../config/razorpay.php';
    if (empty($rzpConfig['key_id']) || empty($rzpConfig['key_secret'])) {
        error_log("[create-order] razorpay config missing");
        Response::error('GATEWAY_ERROR', 'Payment gateway is not configured.', 500);
    }
    
    try {
        $api = new Api($rzpConfig['key_id'], $rzpConfig['key_secret']);
        error_log("[create-order] razorpay=create_started amount=$totalPaise receipt=$orderNumber");
        $rzpOrder = $api->order->create([
            'receipt' => $orderNumber,
            'amount' => $totalPaise,
            'currency' => 'INR',
            'notes' => [
                'public_id' => $orderPublicId,
                'product' => $payload['product_slug']
            ]
        ]);
        $providerOrderId = $rzpOrder['id'];
        error_log("[create-order] razorpay=ok provider_order_id=$providerOrderId");
    } catch (\Exception $rzpe) {
        error_log("[create-order] razorpay failed: " . $rzpe->getMessage());
        // Do not expose gateway internals, return structured gateway error
        Response::error('PAYMENT_GATEWAY_ERROR', 'Unable to initialize payment. Please try again.', 502);
    }
    
    // 6. Record Payment Attempt
    try {
        $attemptPublicId = Security::generateUuid();
        $stmt = $db->prepare("
            INSERT INTO payment_attempts (public_id, order_id, provider, provider_order_id, amount_paise, currency, status, created_at, updated_at)
            VALUES (?, ?, 'RAZORPAY', ?, ?, 'INR', 'CREATED', NOW(), NOW())
        ");
        $stmt->execute([
            $attemptPublicId, $orderId, $providerOrderId, $totalPaise
        ]);
        error_log("[create-order] payment_attempt=ok order_id=$orderId provider_order_id=$providerOrderId");
    } catch (\Exception $pae) {
        error_log("[create-order] payment_attempt failed: " . $pae->getMessage());
        // Order and Razorpay order exist; attempt record failure is non-fatal but log
    }
    
    // 7. Return Safe Checkout Response – never trust frontend amount, always use DB price
    Response::success([
        'order' => [
            'public_id' => $orderPublicId,
            'order_number' => $orderNumber,
            'amount_paise' => $totalPaise,
            'currency' => 'INR'
        ],
        'razorpay' => [
            'key' => $rzpConfig['key_id'],
            'order_id' => $providerOrderId,
            'amount' => $totalPaise,
            'currency' => 'INR',
            'name' => 'AIITZone',
            'description' => $product['name']
        ]
    ]);
    
} catch (\Exception $e) {
    error_log("[create-order] unhandled: " . $e->getMessage());
    throw $e;
}

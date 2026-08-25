<?php
// backend/api/payments/verify.php — server-verified, creates/links account, grants entitlements, creates session
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\Security;
use Ngspl\Api\CustomerAccountService;
use Ngspl\Api\CustomerSessionService;
use Ngspl\Api\CustomerEntitlementService;
use Ngspl\Api\MagicLinkService;
use Razorpay\Api\Api;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$payload = Validator::getJsonPayload();
// Accept both new contract (local_order_public_id) and legacy (orderPublicId)
$localOrderPublicId = $payload['local_order_public_id'] ?? $payload['orderPublicId'] ?? $payload['order_public_id'] ?? $payload['order_publicId'] ?? null;
$missing = Validator::required($payload, ['razorpay_payment_id', 'razorpay_order_id', 'razorpay_signature']);
if (!empty($missing)) {
    Response::error('VALIDATION_ERROR', 'Missing required fields: ' . implode(', ', $missing), 400);
}
if (!empty($localOrderPublicId) && !Security::isValidUuid($localOrderPublicId)) {
    // Log invalid format but continue using provider_order_id lookup for backward compat, but reject if clearly mock
    if (strpos($localOrderPublicId, 'mock_') === 0 || strpos($localOrderPublicId, 'mock_order_') === 0) {
        error_log("[INVALID_SUCCESS_ORDER_REFERENCE] verify received mock id: ".$localOrderPublicId);
        Response::error('INVALID_ORDER_ID', 'Invalid order identifier.', 400);
    }
}

try {
    $db = Database::getConnection();
    $rzpConfig = require __DIR__ . '/../config/razorpay.php';
    
    $api = new Api($rzpConfig['key_id'], $rzpConfig['key_secret']);
    $attributes = [
        'razorpay_order_id' => $payload['razorpay_order_id'],
        'razorpay_payment_id' => $payload['razorpay_payment_id'],
        'razorpay_signature' => $payload['razorpay_signature']
    ];
    try {
        $api->utility->verifyPaymentSignature($attributes);
    } catch (\Exception $e) {
        error_log("[verify] signature invalid for order=".$payload['razorpay_order_id']);
        Response::error('PAYMENT_SIGNATURE_INVALID', 'Payment signature verification failed.', 400);
    }
    
    $stmt = $db->prepare("SELECT id, order_id, provider_order_id FROM payment_attempts WHERE provider_order_id = ? LIMIT 1");
    $stmt->execute([$payload['razorpay_order_id']]);
    $attempt = $stmt->fetch();
    if (!$attempt) {
        Response::error('ORDER_NOT_FOUND', 'Payment attempt not found for this order.', 404);
    }
    // §10.4: Compare expected provider_order_id with local order if provided
    if (!empty($localOrderPublicId)) {
        $ostmt = $db->prepare("SELECT id, public_id FROM orders WHERE public_id = ? LIMIT 1");
        $ostmt->execute([$localOrderPublicId]);
        $localOrder = $ostmt->fetch();
        if (!$localOrder) {
            Response::error('ORDER_NOT_FOUND', 'Local order not found for this payment.', 404);
        }
        if ((int)$localOrder['id'] !== (int)$attempt['order_id']) {
            error_log(sprintf("[verify] provider_order mismatch: attempt.order_id=%d localOrder.id=%d public_id=%s", $attempt['order_id'], $localOrder['id'], $localOrderPublicId));
            Response::error('PAYMENT_SIGNATURE_INVALID', 'Order and payment do not match.', 400);
        }
    }

    // Idempotent: update attempt
    $upd = $db->prepare("UPDATE payment_attempts SET provider_payment_id = ?, provider_signature = ?, status = 'VERIFIED', signature_verified = TRUE, updated_at = NOW() WHERE id = ?");
    $upd->execute([$payload['razorpay_payment_id'], $payload['razorpay_signature'], $attempt['id']]);

    // Use centralized OrderPaidService for idempotent fulfillment
    // First ensure order is marked PAID before fulfillment (OrderPaidService expects PAID or will ensure)
    $db->beginTransaction();
    try {
        // Mark PAID optimistically (idempotent)
        $updOrder = $db->prepare("UPDATE orders SET status='PAID', updated_at=NOW() WHERE id=? AND status IN ('PENDING_PAYMENT','PAYMENT_FAILED','PAYMENT_PROCESSING')");
        $updOrder->execute([$attempt['order_id']]);

        $stmt = $db->prepare("SELECT public_id, order_number, customer_id FROM orders WHERE id=? LIMIT 1");
        $stmt->execute([$attempt['order_id']]);
        $order = $stmt->fetch();
        if (!$order) throw new \RuntimeException('Order not found');

        // Centralized fulfillment (account + entitlements + emails) — idempotent
        $account = \Ngspl\Api\OrderPaidService::processPaidOrder($db, (int)$attempt['order_id']);

        // Create session for this browser (must be before output)
        \Ngspl\Api\CustomerSessionService::createSession($db, (int)$account['id']);

        $db->commit();

        \Ngspl\Api\EmailService::processQueue();

        $frontend = $_ENV['FRONTEND_URL'] ?? $_ENV['NEXT_PUBLIC_SITE_URL'] ?? 'https://aiitzone.com';
        $myProductsUrl = rtrim($frontend,'/').'/my-products';

        Response::success([
            'order_public_id' => $order['public_id'],
            'order_number' => $order['order_number'],
            'status' => 'PAID',
            'account_public_id' => $account['public_id'],
            'my_products_url' => $myProductsUrl,
        ]);

    } catch (\Exception $e) {
        if ($db->inTransaction()) $db->rollBack();
        error_log('Verify fulfillment transaction failed: '.$e->getMessage().' trace:'.substr($e->getTraceAsString(),0,800));
        throw $e;
    }
    
} catch (\Exception $e) {
    throw $e;
}

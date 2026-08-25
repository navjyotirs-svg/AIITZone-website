<?php
// POST /api/payments/reconcile.php — body: {order_public_id} — idempotent reconciliation for existing payment (no new charge)
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\CustomerSessionService;
use Ngspl\Api\OrderPaidService;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$payload = Validator::getJsonPayload();
$orderPublicId = $payload['order_public_id'] ?? $payload['order_publicId'] ?? $payload['order_id'] ?? $payload['public_id'] ?? '';
if (empty($orderPublicId)) {
    // Try GET param fallback for older clients
    $orderPublicId = $_GET['order'] ?? '';
}
if (empty($orderPublicId) || !\Ngspl\Api\Security::isValidUuid($orderPublicId)) {
    Response::error('VALIDATION_ERROR', 'Missing or invalid order_public_id.', 400);
}

try {
    $db = Database::getConnection();
    $stmt = $db->prepare("SELECT id, status, public_id, order_number, customer_id FROM orders WHERE public_id = ? LIMIT 1");
    $stmt->execute([$orderPublicId]);
    $order = $stmt->fetch();
    if (!$order) {
        Response::error('ORDER_NOT_FOUND', 'Order not found.', 404);
    }

    // If already PAID, ensure fulfillment idempotently and create session
    if ($order['status'] === 'PAID') {
        // Ensure account/entitlements (idempotent)
        $account = OrderPaidService::processPaidOrder($db, (int)$order['id']);
        // Create session for this browser (reconcile caller)
        CustomerSessionService::createSession($db, (int)$account['id']);
        $frontend = $_ENV['FRONTEND_URL'] ?? $_ENV['NEXT_PUBLIC_SITE_URL'] ?? 'https://aiitzone.com';
        $myProductsUrl = rtrim($frontend,'/') . '/my-products';
        Response::success([
            'status' => 'PAID',
            'order_public_id' => $order['public_id'],
            'order_number' => $order['order_number'],
            'my_products_url' => $myProductsUrl,
            'account_public_id' => $account['public_id'],
            'reconciled' => true,
        ]);
    }

    // Not yet PAID — check payment_attempts
    $astmt = $db->prepare("SELECT provider_order_id, provider_payment_id, status FROM payment_attempts WHERE order_id = ? ORDER BY updated_at DESC LIMIT 1");
    $astmt->execute([$order['id']]);
    $attempt = $astmt->fetch();

    if ($order['status'] === 'PAYMENT_PROCESSING' || $order['status'] === 'PENDING_PAYMENT') {
        // If we have a Razorpay payment id, we could verify via Razorpay API fetch here (optional)
        // For now, if webhook already verified, it would have marked PAID; if not, we report pending
        // Try optional server-side Razorpay fetch if configured and provider_payment_id exists
        if ($attempt && !empty($attempt['provider_payment_id']) && !empty($attempt['provider_order_id'])) {
            try {
                $cfg = require __DIR__ . '/../config/razorpay.php';
                if (!empty($cfg['key_id']) && !empty($cfg['key_secret'])) {
                    $api = new \Razorpay\Api\Api($cfg['key_id'], $cfg['key_secret']);
                    $payment = $api->payment->fetch($attempt['provider_payment_id']);
                    $pStatus = $payment['status'] ?? '';
                    if ($pStatus === 'captured' || $pStatus === 'authorized') {
                        // Promote to PAID idempotently
                        $account = OrderPaidService::processPaidOrder($db, (int)$order['id']);
                        $db->exec("UPDATE orders SET status='PAID', updated_at=NOW() WHERE id=".(int)$order['id']." AND status!='PAID'");
                        CustomerSessionService::createSession($db, (int)$account['id']);
                        $frontend = $_ENV['FRONTEND_URL'] ?? $_ENV['NEXT_PUBLIC_SITE_URL'] ?? 'https://aiitzone.com';
                        Response::success([
                            'status' => 'PAID',
                            'order_public_id' => $order['public_id'],
                            'order_number' => $order['order_number'],
                            'my_products_url' => rtrim($frontend,'/').'/my-products',
                            'account_public_id' => $account['public_id'],
                            'reconciled_via_gateway' => true,
                        ]);
                    }
                }
            } catch (\Exception $e) {
                error_log('reconcile gateway fetch failed: '.$e->getMessage());
            }
        }
        Response::success([
            'status' => $order['status'],
            'order_public_id' => $order['public_id'],
            'order_number' => $order['order_number'],
            'reconciled' => false,
            'message' => 'Payment is still being confirmed. Please try again shortly and do not make another payment.',
        ]);
    }

    if (in_array($order['status'], ['PAYMENT_FAILED','CANCELLED','REFUNDED'], true)) {
        Response::success([
            'status' => $order['status'],
            'order_public_id' => $order['public_id'],
            'order_number' => $order['order_number'],
            'reconciled' => false,
        ]);
    }

    Response::success([
        'status' => $order['status'],
        'order_public_id' => $order['public_id'],
        'order_number' => $order['order_number'],
    ]);

} catch (\Exception $e) {
    throw $e;
}

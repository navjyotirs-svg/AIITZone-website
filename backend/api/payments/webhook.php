<?php
// backend/api/payments/webhook.php — also provisions account/entitlements if browser verify missed
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\OrderPaidService;
use Razorpay\Api\Api;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$rzpConfig = require __DIR__ . '/../config/razorpay.php';
$isHttps = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') || 
           (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');

if ($rzpConfig['mode'] === 'live' && !$isHttps) {
    Response::error('INSECURE_CONNECTION', 'Live webhooks must be over HTTPS.', 403);
}

$rawBody = file_get_contents('php://input');
$signature = $_SERVER['HTTP_X_RAZORPAY_SIGNATURE'] ?? '';
if (empty($signature)) {
    Response::error('MISSING_SIGNATURE', 'Webhook signature is missing.', 400);
}

try {
    $db = Database::getConnection();
    $api = new Api($rzpConfig['key_id'], $rzpConfig['key_secret']);
    try {
        $api->utility->verifyWebhookSignature($rawBody, $signature, $rzpConfig['webhook_secret']);
    } catch (\Exception $e) {
        Response::error('INVALID_SIGNATURE', 'Webhook signature verification failed.', 400);
    }
    $payload = json_decode($rawBody, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        Response::error('INVALID_PAYLOAD', 'Malformed webhook payload.', 400);
    }
    $providerEventId = $payload['account_id'] . '_' . (isset($payload['event']) ? md5(json_encode($payload)) : md5($rawBody));
    $eventIdHeader = $_SERVER['HTTP_X_RAZORPAY_EVENT_ID'] ?? $providerEventId;
    $stmt = $db->prepare("SELECT id FROM payment_events WHERE provider_event_id = ? LIMIT 1");
    $stmt->execute([$eventIdHeader]);
    if ($stmt->fetch()) {
        Response::success(['message' => 'Event already processed.']);
    }
    $eventType = $payload['event'] ?? 'unknown';
    $insertEvent = $db->prepare("INSERT INTO payment_events (provider, provider_event_id, event_type, payload_json, signature_verified, processed, created_at) VALUES ('RAZORPAY', ?, ?, ?, TRUE, FALSE, NOW())");
    $insertEvent->execute([$eventIdHeader, $eventType, $rawBody]);
    $eventId = $db->lastInsertId();

    if ($eventType === 'payment.captured' || $eventType === 'order.paid') {
        $paymentEntity = $payload['payload']['payment']['entity'] ?? [];
        $orderEntity = $payload['payload']['order']['entity'] ?? [];
        $providerOrderId = $paymentEntity['order_id'] ?? $orderEntity['id'] ?? null;
        if ($providerOrderId) {
            $stmt = $db->prepare("SELECT id, order_number, customer_id, total_paise, status, public_id FROM orders WHERE id = (SELECT order_id FROM payment_attempts WHERE provider_order_id = ? LIMIT 1) LIMIT 1");
            $stmt->execute([$providerOrderId]);
            $order = $stmt->fetch();
            if ($order) {
                $needsProvision = false;
                if ($order['status'] !== 'PAID') {
                    $db->beginTransaction();
                    $upd = $db->prepare("UPDATE orders SET status = 'PAID', updated_at = NOW() WHERE id = ?");
                    $upd->execute([$order['id']]);
                    $needsProvision = true;
                    $db->commit();
                } else {
                    // Check if account/entitlements missing (browser verify may have been closed)
                    $slugStmt = $db->prepare("SELECT product_slug_snapshot FROM order_items WHERE order_id = ? LIMIT 1");
                    $slugStmt->execute([$order['id']]);
                    $slug = $slugStmt->fetchColumn();
                    $cstmt = $db->prepare("SELECT email_normalized FROM customers c JOIN customer_accounts ca ON ca.email_normalized = LOWER(TRIM(c.email)) WHERE c.id = ? LIMIT 1");
                    // Simpler: check customer_entitlements existence
                    $chk = $db->prepare("SELECT COUNT(*) FROM customer_entitlements WHERE order_id = ?");
                    $chk->execute([$order['id']]);
                    if ((int)$chk->fetchColumn() === 0) $needsProvision = true;
                }

                if ($needsProvision) {
                    try {
                        OrderPaidService::processPaidOrder($db, (int)$order['id']);
                    } catch (\Exception $e) {
                        error_log('Webhook OrderPaidService failed: '.$e->getMessage());
                    }
                }
            }
        }
    }
    $updEv = $db->prepare("UPDATE payment_events SET processed = TRUE, processed_at = NOW() WHERE id = ?");
    $updEv->execute([$eventId]);
    \Ngspl\Api\EmailService::processQueue();
    Response::success(['message' => 'Webhook processed successfully.']);
} catch (\Exception $e) {
    throw $e;
}

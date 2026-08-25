<?php
// POST /api/customer/download-token.php — body: {entitlement_key} or {deliverable_id}
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\CustomerSessionService;
use Ngspl\Api\Fulfillment;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

try {
    $db = Database::getConnection();
    $account = CustomerSessionService::getAuthenticatedAccount($db);
    if (!$account) {
        Response::error('UNAUTHENTICATED', 'Not authenticated.', 401);
    }
    $payload = Validator::getJsonPayload();
    $accountId = (int)$account['id'];

    // Deliverable download
    if (!empty($payload['deliverable_id'])) {
        $delId = (int)$payload['deliverable_id'];
        $stmt = $db->prepare("SELECT id, customer_account_id, order_id, status, file_path FROM order_deliverables WHERE id = ? LIMIT 1");
        $stmt->execute([$delId]);
        $del = $stmt->fetch();
        if (!$del) Response::error('NOT_FOUND', 'Deliverable not found.', 404);
        // IDOR: ensure belongs to this account (via customer_account_id or via order entitlements)
        $owns = false;
        if ((int)($del['customer_account_id'] ?? 0) === $accountId) $owns = true;
        else {
            $chk = $db->prepare("SELECT COUNT(*) FROM customer_entitlements WHERE customer_account_id = ? AND order_id = ? LIMIT 1");
            $chk->execute([$accountId, $del['order_id']]);
            if ((int)$chk->fetchColumn() > 0) $owns = true;
        }
        if (!$owns) {
            // Log denied
            Fulfillment::logDownload($db, (int)$del['order_id'], null, $delId, null, 'DENIED', 'IDOR');
            Response::error('FORBIDDEN', 'You do not have access to this deliverable.', 403);
        }
        if ($del['status'] !== 'READY' || empty($del['file_path'])) {
            Response::error('NOT_READY', 'This deliverable is still in preparation.', 403);
        }
        // Verify order PAID
        $ostmt = $db->prepare("SELECT status FROM orders WHERE id = ? LIMIT 1");
        $ostmt->execute([$del['order_id']]);
        if ($ostmt->fetchColumn() !== 'PAID') {
            Response::error('ORDER_NOT_PAID', 'Order not paid.', 403);
        }
        $token = Fulfillment::createDownloadToken($db, (int)$del['order_id'], null, $delId, 30);
        Response::success(['token' => $token, 'url' => "/downloads/file.php?token=" . urlencode($token), 'expires_in_minutes'=>30]);
    }

    // Entitlement-based asset download
    $key = $payload['entitlement_key'] ?? $payload['asset_key'] ?? null;
    if (empty($key)) {
        Response::error('VALIDATION_ERROR', 'Missing entitlement_key or deliverable_id.', 400);
    }
    // Normalize key
    $map = [
        'HRMS' => 'HRMS_DOWNLOAD',
        'HRMS_PACKAGE' => 'HRMS_DOWNLOAD',
        'GATEPASS' => 'GATEPASS_DOWNLOAD',
        'GATEPASS_PACKAGE' => 'GATEPASS_DOWNLOAD',
        'HRMS_ACCESS' => 'HRMS_DOWNLOAD',
        'GATEPASS_ACCESS' => 'GATEPASS_DOWNLOAD',
    ];
    $entKey = $map[$key] ?? $key;
    if (!in_array($entKey, ['HRMS_DOWNLOAD','GATEPASS_DOWNLOAD'], true)) {
        Response::error('INVALID_KEY', 'Invalid entitlement key.', 400);
    }

    // Verify customer owns this entitlement and order is PAID
    $stmt = $db->prepare("
        SELECT ce.order_id, ce.asset_id, o.status as order_status FROM customer_entitlements ce
        JOIN orders o ON o.id = ce.order_id
        WHERE ce.customer_account_id = ? AND ce.entitlement_key = ? AND ce.status IN ('ACTIVE','AVAILABLE') LIMIT 1
    ");
    $stmt->execute([$accountId, $entKey]);
    $row = $stmt->fetch();
    if (!$row) {
        // Also check alternative: customer might have entitlement under different key (ACCESS vs DOWNLOAD)
        $alt = $entKey === 'HRMS_DOWNLOAD' ? 'HRMS_ACCESS' : 'GATEPASS_ACCESS';
        $stmt->execute([$accountId, $alt]);
        $row = $stmt->fetch();
        if (!$row) {
            Fulfillment::logDownload($db, 0, null, null, null, 'DENIED', 'NO_ENTITLEMENT');
            Response::error('FORBIDDEN', 'You do not own this product.', 403);
        }
    }
    if ($row['order_status'] !== 'PAID') {
        Response::error('ORDER_NOT_PAID', 'Order not paid.', 403);
    }
    // Resolve asset_id
    $assetId = $row['asset_id'];
    if (empty($assetId)) {
        $assetKey = $entKey === 'HRMS_DOWNLOAD' ? 'HRMS_PACKAGE' : 'GATEPASS_PACKAGE';
        $a = $db->prepare("SELECT id FROM digital_assets WHERE asset_key = ? AND is_active = TRUE LIMIT 1");
        $a->execute([$assetKey]);
        $assetId = $a->fetchColumn();
        if (!$assetId) Response::error('ASSET_NOT_FOUND', 'Product file not configured.', 404);
    } else {
        // Verify asset still active
        $a = $db->prepare("SELECT id FROM digital_assets WHERE id = ? AND is_active = TRUE LIMIT 1");
        $a->execute([$assetId]);
        if (!$a->fetchColumn()) Response::error('ASSET_NOT_FOUND', 'Product file not available.', 404);
    }

    $token = Fulfillment::createDownloadToken($db, (int)$row['order_id'], (int)$assetId, null, 30);
    Response::success(['token' => $token, 'url' => "/downloads/file.php?token=" . urlencode($token), 'expires_in_minutes'=>30]);

} catch (\Exception $e) {
    throw $e;
}

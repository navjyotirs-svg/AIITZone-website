<?php
// backend/api/orders/fulfillment.php
// GET /api/orders/fulfillment.php?order=PUBLIC_ORDER_ID
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Security;
use Ngspl\Api\Fulfillment;

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$publicOrderId = $_GET['order'] ?? '';

if (empty($publicOrderId) || !Security::isValidUuid($publicOrderId)) {
    Response::error('INVALID_ORDER_ID', 'Invalid order identifier.', 400);
}

try {
    $db = Database::getConnection();

    // Fetch order with customer + product
    $stmt = $db->prepare("
        SELECT o.id, o.public_id, o.order_number, o.total_paise, o.status, o.created_at, o.updated_at,
               c.name as customer_name, c.email as customer_email,
               oi.product_slug_snapshot, oi.product_name_snapshot, p.name as product_name, p.slug as product_slug
        FROM orders o
        LEFT JOIN customers c ON c.id = o.customer_id
        LEFT JOIN order_items oi ON oi.order_id = o.id
        LEFT JOIN products p ON p.id = oi.product_id
        WHERE o.public_id = ?
        LIMIT 1
    ");
    $stmt->execute([$publicOrderId]);
    $order = $stmt->fetch();

    if (!$order) {
        Response::error('ORDER_NOT_FOUND', 'Order not found.', 404);
    }

    $status = $order['status'];
    $productSlug = $order['product_slug_snapshot'] ?? $order['product_slug'] ?? 'hrms-package';
    $productName = $order['product_name_snapshot'] ?? $order['product_name'] ?? 'HRMS Platform';

    // Handle non-PAID states without exposing entitlements
    if (in_array($status, ['PENDING_PAYMENT', 'PAYMENT_PROCESSING', 'DRAFT'], true)) {
        Response::success([
            'order' => [
                'order_number' => $order['order_number'],
                'status' => $status,
                'product' => ['slug' => $productSlug, 'name' => $productName],
                'amount_paise' => (int) $order['total_paise'],
                'currency' => 'INR',
                'created_at' => $order['created_at'],
            ],
            'fulfillment' => ['state' => 'PAYMENT_PROCESSING', 'message' => 'Confirming your payment...'],
            'entitlements' => [],
            'deliverables' => [],
        ]);
    }

    if (in_array($status, ['PAYMENT_FAILED', 'CANCELLED'], true)) {
        Response::success([
            'order' => [
                'order_number' => $order['order_number'],
                'status' => $status,
                'product' => ['slug' => $productSlug, 'name' => $productName],
                'amount_paise' => (int) $order['total_paise'],
                'currency' => 'INR',
                'created_at' => $order['created_at'],
            ],
            'fulfillment' => ['state' => 'PAYMENT_FAILED', 'message' => 'Payment was not completed.'],
            'entitlements' => [],
            'deliverables' => [],
        ]);
    }

    if ($status === 'REFUNDED') {
        Response::success([
            'order' => [
                'order_number' => $order['order_number'],
                'status' => $status,
                'product' => ['slug' => $productSlug, 'name' => $productName],
                'amount_paise' => (int) $order['total_paise'],
                'currency' => 'INR',
                'created_at' => $order['created_at'],
            ],
            'fulfillment' => ['state' => 'REFUNDED', 'message' => 'This order has been refunded. Download access is disabled.'],
            'entitlements' => [],
            'deliverables' => [],
        ]);
    }

    // PAID -> provide fulfillment
    if ($status === 'PAID') {
        // Ensure entitlements exist (idempotent)
        try {
            Fulfillment::ensureEntitlements($db, (int) $order['id'], $productSlug);
        } catch (\Exception $e) {
            // Log but continue; if table not yet migrated, return without entitlements
            error_log('Fulfillment ensure failed: ' . $e->getMessage());
        }

        // Fetch entitlements
        $entStmt = $db->prepare("
            SELECT oe.id, oe.status, oe.entitlement_type, oe.available_at, oe.expires_at,
                   da.asset_key, da.asset_name, da.version, da.asset_type
            FROM order_entitlements oe
            LEFT JOIN digital_assets da ON da.id = oe.asset_id
            WHERE oe.order_id = ?
            ORDER BY oe.id ASC
        ");
        $entStmt->execute([$order['id']]);
        $entitlementsRaw = $entStmt->fetchAll();

        // Fetch deliverables
        $delStmt = $db->prepare("
            SELECT id, name, deliverable_type, status, available_at
            FROM order_deliverables
            WHERE order_id = ?
            ORDER BY id ASC
        ");
        $delStmt->execute([$order['id']]);
        $deliverablesRaw = $delStmt->fetchAll();

        // Build entitlements with download tokens for AVAILABLE
        $entitlements = [];
        foreach ($entitlementsRaw as $row) {
            $isAvailable = $row['status'] === 'AVAILABLE';
            $item = [
                'key' => $row['asset_key'] ?? 'UNKNOWN',
                'name' => $row['asset_name'] ?? 'Product',
                'status' => $row['status'],
                'version' => $row['version'] ?? null,
                'type' => $row['asset_type'] ?? null,
            ];

            // Enrich display names for known keys
            if ($row['asset_key'] === 'HRMS_PACKAGE') {
                $item['name'] = 'HRMS';
                $item['description'] = 'Workforce Management Platform — Employees, Attendance, Leave, Tasks, Reports';
            } elseif ($row['asset_key'] === 'GATEPASS_PACKAGE') {
                $item['name'] = 'Digital Gate Pass';
                $item['description'] = 'Visitor registration, approval flow, digital entry/exit, gate operations';
            }

            if ($isAvailable) {
                // Determine asset_id for token
                $assetId = null;
                $assetLookup = $db->prepare("SELECT id FROM digital_assets WHERE asset_key = ? AND is_active = TRUE LIMIT 1");
                $assetLookup->execute([$row['asset_key']]);
                $assetId = $assetLookup->fetchColumn();
                if ($assetId) {
                    $token = Fulfillment::createDownloadToken($db, (int) $order['id'], (int) $assetId, null, 30);
                    $item['download_token'] = $token;
                    $item['download_url'] = "/downloads/file.php?token=" . urlencode($token);
                    $item['expires_in_minutes'] = 30;
                }
            }

            $entitlements[] = $item;
        }

        // Build deliverables with tokens if READY
        $deliverables = [];
        foreach ($deliverablesRaw as $row) {
            $isReady = $row['status'] === 'READY';
            $item = [
                'id' => (int) $row['id'],
                'name' => $row['name'],
                'type' => $row['deliverable_type'],
                'status' => $row['status'],
            ];
            if ($isReady) {
                $token = Fulfillment::createDownloadToken($db, (int) $order['id'], null, (int) $row['id'], 30);
                $item['download_token'] = $token;
                $item['download_url'] = "/downloads/file.php?token=" . urlencode($token);
                $item['expires_in_minutes'] = 30;
            }
            $deliverables[] = $item;
        }

        // Determine fulfillment state
        $hasPendingDeliverable = false;
        foreach ($deliverables as $d) {
            if (in_array($d['status'], ['REQUIREMENT_REVIEW', 'IN_PROGRESS'], true)) {
                $hasPendingDeliverable = true;
                break;
            }
        }

        $fulfillmentState = $hasPendingDeliverable ? 'PARTIALLY_AVAILABLE' : 'AVAILABLE';

        Response::success([
            'order' => [
                'order_number' => $order['order_number'],
                'status' => 'PAID',
                'product' => ['slug' => $productSlug, 'name' => $productName],
                'amount_paise' => (int) $order['total_paise'],
                'currency' => 'INR',
                'created_at' => $order['created_at'],
            ],
            'fulfillment' => [
                'state' => $fulfillmentState,
                'message' => $hasPendingDeliverable ? 'Payment confirmed. Some custom deliverables are in preparation.' : 'Your purchase is confirmed and ready.',
            ],
            'entitlements' => $entitlements,
            'deliverables' => $deliverables,
        ]);
    }

    // Fallback for unknown status
    Response::success([
        'order' => [
            'order_number' => $order['order_number'],
            'status' => $status,
            'product' => ['slug' => $productSlug, 'name' => $productName],
            'amount_paise' => (int) $order['total_paise'],
            'currency' => 'INR',
            'created_at' => $order['created_at'],
        ],
        'fulfillment' => ['state' => 'UNKNOWN', 'message' => 'Order status: ' . $status],
        'entitlements' => [],
        'deliverables' => [],
    ]);

} catch (\Exception $e) {
    throw $e;
}

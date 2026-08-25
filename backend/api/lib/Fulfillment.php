<?php
// backend/api/lib/Fulfillment.php
namespace Ngspl\Api;

use PDO;

class Fulfillment
{
    /**
     * Map product slug -> required asset keys
     */
    public const PRODUCT_ASSET_MAP = [
        'hrms-package' => ['HRMS_PACKAGE'],
        'hrms-digital-gatepass' => ['HRMS_PACKAGE', 'GATEPASS_PACKAGE'],
        'complete-digital-package' => ['HRMS_PACKAGE', 'GATEPASS_PACKAGE'],
        'complete-digital-business-package' => ['HRMS_PACKAGE', 'GATEPASS_PACKAGE'],
        'complete-digital' => ['HRMS_PACKAGE', 'GATEPASS_PACKAGE'],
        // Service starters — no downloadable software assets; entitlements are service/project based
        'seo-optimization-starter' => [],
        'seo-optimization' => [],
        'digital-marketing-starter' => [],
        'digital-marketing' => [],
        'branding-digital-presence-starter' => [],
        'branding-digital-presence' => [],
    ];

    /**
     * Map product slug -> deliverables to create (for custom package only)
     */
    public const PRODUCT_DELIVERABLE_MAP = [
        'complete-digital-package' => [
            ['name' => 'Custom Website / Web App', 'type' => 'CUSTOM_WEBSITE'],
            ['name' => 'Custom Application', 'type' => 'CUSTOM_APPLICATION'],
        ],
        'complete-digital-business-package' => [
            ['name' => 'Custom Website / Web App', 'type' => 'CUSTOM_WEBSITE'],
            ['name' => 'Custom Application', 'type' => 'CUSTOM_APPLICATION'],
        ],
        'complete-digital' => [
            ['name' => 'Custom Website / Web App', 'type' => 'CUSTOM_WEBSITE'],
            ['name' => 'Custom Application', 'type' => 'CUSTOM_APPLICATION'],
        ],
    ];

    /**
     * Ensure entitlements + deliverables exist for a PAID order (idempotent)
     */
    public static function ensureEntitlements(PDO $db, int $orderId, string $productSlug): void
    {
        // Check if entitlements already exist
        $stmt = $db->prepare("SELECT COUNT(*) FROM order_entitlements WHERE order_id = ?");
        $stmt->execute([$orderId]);
        $count = (int) $stmt->fetchColumn();

        // Need to create entitlements if none exist for PAID order
        // But do not recreate if already present
        if ($count > 0) {
            return;
        }

        $assetKeys = self::PRODUCT_ASSET_MAP[$productSlug] ?? ['HRMS_PACKAGE'];

        foreach ($assetKeys as $assetKey) {
            $stmt = $db->prepare("SELECT id FROM digital_assets WHERE asset_key = ? AND is_active = TRUE ORDER BY created_at DESC LIMIT 1");
            $stmt->execute([$assetKey]);
            $asset = $stmt->fetch();
            // Even if asset not yet seeded, create entitlement with NULL asset_id + PENDING status
            // It will become AVAILABLE once asset exists
            $assetId = $asset ? $asset['id'] : null;
            $status = $asset ? 'AVAILABLE' : 'PENDING';

            // Find order_item for linkage
            $itemStmt = $db->prepare("SELECT id FROM order_items WHERE order_id = ? AND product_slug_snapshot = ? LIMIT 1");
            $itemStmt->execute([$orderId, $productSlug]);
            $orderItemId = $itemStmt->fetchColumn();

            $ins = $db->prepare("
                INSERT INTO order_entitlements (order_id, order_item_id, asset_id, entitlement_type, status, available_at, created_at, updated_at)
                VALUES (?, ?, ?, 'PRODUCT', ?, ?, NOW(), NOW())
            ");
            $availableAt = $status === 'AVAILABLE' ? date('Y-m-d H:i:s') : null;
            $ins->execute([$orderId, $orderItemId ?: null, $assetId, $status, $availableAt]);
        }

        // Create deliverables for complete package
        if (isset(self::PRODUCT_DELIVERABLE_MAP[$productSlug])) {
            foreach (self::PRODUCT_DELIVERABLE_MAP[$productSlug] as $del) {
                $check = $db->prepare("SELECT id FROM order_deliverables WHERE order_id = ? AND deliverable_type = ? LIMIT 1");
                $check->execute([$orderId, $del['type']]);
                if ($check->fetchColumn()) {
                    continue;
                }
                $ins = $db->prepare("
                    INSERT INTO order_deliverables (order_id, name, deliverable_type, status, created_at, updated_at)
                    VALUES (?, ?, ?, 'REQUIREMENT_REVIEW', NOW(), NOW())
                ");
                $ins->execute([$orderId, $del['name'], $del['type']]);
            }
        }
    }

    /**
     * Generate temporary download token (30 min) for an asset/deliverable
     */
    public static function createDownloadToken(PDO $db, int $orderId, ?int $assetId = null, ?int $deliverableId = null, int $minutes = 30): string
    {
        $rawToken = Security::generateSecureToken(32);
        $hash = Security::hashToken($rawToken);
        $expiresAt = date('Y-m-d H:i:s', strtotime("+{$minutes} minutes"));

        $stmt = $db->prepare("
            INSERT INTO download_tokens (token_hash, order_id, asset_id, deliverable_id, expires_at, created_at)
            VALUES (?, ?, ?, ?, ?, NOW())
        ");
        $stmt->execute([$hash, $orderId, $assetId, $deliverableId, $expiresAt]);

        return $rawToken;
    }

    /**
     * Log download event
     */
    public static function logDownload(PDO $db, int $orderId, ?int $assetId, ?int $deliverableId, ?int $tokenId, string $result, ?string $errorCode = null): void
    {
        $ip = $_SERVER['REMOTE_ADDR'] ?? null;
        $ua = $_SERVER['HTTP_USER_AGENT'] ?? null;
        $stmt = $db->prepare("
            INSERT INTO download_events (order_id, asset_id, deliverable_id, token_id, result, ip_address, user_agent, error_code, downloaded_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
        ");
        $stmt->execute([$orderId, $assetId, $deliverableId, $tokenId, $result, $ip, $ua, $errorCode]);
    }
}

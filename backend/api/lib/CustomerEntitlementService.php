<?php
// backend/api/lib/CustomerEntitlementService.php
namespace Ngspl\Api;

use PDO;

class CustomerEntitlementService
{
    /**
     * Package -> entitlement keys (customer_entitlements)
     */
    public const PACKAGE_ENTITLEMENTS = [
        'hrms-package' => ['HRMS_ACCESS','HRMS_DOWNLOAD'],
        'hrms-digital-gatepass' => ['HRMS_ACCESS','HRMS_DOWNLOAD','GATEPASS_ACCESS','GATEPASS_DOWNLOAD'],
        'complete-digital-package' => ['HRMS_ACCESS','HRMS_DOWNLOAD','GATEPASS_ACCESS','GATEPASS_DOWNLOAD','CUSTOM_WEBSITE_PROJECT','CUSTOM_APPLICATION_PROJECT'],
        'complete-digital-business-package' => ['HRMS_ACCESS','HRMS_DOWNLOAD','GATEPASS_ACCESS','GATEPASS_DOWNLOAD','CUSTOM_WEBSITE_PROJECT','CUSTOM_APPLICATION_PROJECT'],
        'complete-digital' => ['HRMS_ACCESS','HRMS_DOWNLOAD','GATEPASS_ACCESS','GATEPASS_DOWNLOAD','CUSTOM_WEBSITE_PROJECT','CUSTOM_APPLICATION_PROJECT'],
        // Digital Growth Starter services — managed services, not software downloads
        'seo-optimization-starter' => ['SEO_STARTER_SERVICE'],
        'seo-optimization' => ['SEO_STARTER_SERVICE'],
        'digital-marketing-starter' => ['DIGITAL_MARKETING_STARTER_SERVICE'],
        'digital-marketing' => ['DIGITAL_MARKETING_STARTER_SERVICE'],
        'branding-digital-presence-starter' => ['BRANDING_STARTER_PROJECT'],
        'branding-digital-presence' => ['BRANDING_STARTER_PROJECT'],
    ];

    /**
     * Idempotent grant for a PAID order. Must be inside transaction with account creation.
     */
    public static function grantForPaidOrder(PDO $db, int $customerAccountId, int $orderId): void
    {
        // Resolve product slug
        $stmt = $db->prepare("SELECT product_slug_snapshot, product_id FROM order_items WHERE order_id = ? LIMIT 1");
        $stmt->execute([$orderId]);
        $item = $stmt->fetch();
        if (!$item) return;
        $slug = $item['product_slug_snapshot'];
        $productId = $item['product_id'];
        // Normalize alias
        $aliases = [
            'complete-digital-business-package' => 'complete-digital-package',
            'complete-digital' => 'complete-digital-package',
            'hrms-gatepass' => 'hrms-digital-gatepass',
        ];
        $canonical = $aliases[$slug] ?? $slug;
        $keys = self::PACKAGE_ENTITLEMENTS[$slug] ?? self::PACKAGE_ENTITLEMENTS[$canonical] ?? ['HRMS_ACCESS','HRMS_DOWNLOAD'];

        foreach ($keys as $key) {
            // Check existence
            $chk = $db->prepare("SELECT id FROM customer_entitlements WHERE customer_account_id = ? AND order_id = ? AND entitlement_key = ? LIMIT 1");
            $chk->execute([$customerAccountId, $orderId, $key]);
            if ($chk->fetchColumn()) continue;

            // Resolve asset_id for download keys if possible
            $assetId = null;
            if (in_array($key, ['HRMS_DOWNLOAD','HRMS_ACCESS'], true)) {
                $a = $db->prepare("SELECT id FROM digital_assets WHERE asset_key = 'HRMS_PACKAGE' AND is_active = TRUE LIMIT 1");
                $a->execute();
                $assetId = $a->fetchColumn() ?: null;
            } elseif (in_array($key, ['GATEPASS_DOWNLOAD','GATEPASS_ACCESS'], true)) {
                $a = $db->prepare("SELECT id FROM digital_assets WHERE asset_key = 'GATEPASS_PACKAGE' AND is_active = TRUE LIMIT 1");
                $a->execute();
                $assetId = $a->fetchColumn() ?: null;
            }

            $status = in_array($key, ['HRMS_DOWNLOAD','GATEPASS_DOWNLOAD','HRMS_ACCESS','GATEPASS_ACCESS'], true) ? 'ACTIVE' : 'ACTIVE';
            // For project entitlements, status ACTIVE means project exists; download for custom only when deliverable READY

            $ins = $db->prepare("
                INSERT INTO customer_entitlements (customer_account_id, order_id, order_item_id, product_id, asset_id, entitlement_key, status, granted_at, created_at, updated_at)
                VALUES (?, ?, (SELECT id FROM order_items WHERE order_id = ? LIMIT 1), ?, ?, ?, ?, NOW(), NOW(), NOW())
            ");
            $orderItemIdPlaceholder = $orderId; // subquery handles it, but need binding
            $ins->execute([$customerAccountId, $orderId, $orderId, $productId, $assetId, $key, $status]);
        }

        // Also ensure order-level entitlements/deliverables via existing Fulfillment (idempotent)
        try {
            Fulfillment::ensureEntitlements($db, $orderId, $canonical);
            // Link deliverables to customer_account_id
            $upd = $db->prepare("UPDATE order_deliverables SET customer_account_id = ? WHERE order_id = ? AND customer_account_id IS NULL");
            $upd->execute([$customerAccountId, $orderId]);
        } catch (\Exception $e) {
            error_log('CustomerEntitlement Fulfillment ensure failed: ' . $e->getMessage());
        }
    }

    /**
     * Check if account owns entitlement key (ACTIVE/AVAILABLE)
     */
    public static function hasEntitlement(PDO $db, int $customerAccountId, string $key): bool
    {
        $stmt = $db->prepare("SELECT COUNT(*) FROM customer_entitlements WHERE customer_account_id = ? AND entitlement_key = ? AND status IN ('ACTIVE','AVAILABLE') LIMIT 1");
        $stmt->execute([$customerAccountId, $key]);
        return ((int) $stmt->fetchColumn()) > 0;
    }
}

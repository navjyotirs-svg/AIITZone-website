<?php
// GET /api/customer/products.php — returns ONLY owned entitlements + deliverables
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\CustomerSessionService;

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

try {
    header('Cache-Control: no-store, no-cache, must-revalidate, private');
    header('Pragma: no-cache');
    $db = Database::getConnection();
    $account = CustomerSessionService::getAuthenticatedAccount($db);
    if (!$account) {
        Response::error('UNAUTHENTICATED', 'Not authenticated.', 401);
    }
    $accountId = (int)$account['id'];

    // Fetch customer entitlements (authoritative)
    $stmt = $db->prepare("
        SELECT ce.entitlement_key, ce.status, ce.order_id, o.order_number, o.status as order_status, p.name as product_name, p.slug as product_slug, da.asset_key, da.asset_name, da.version
        FROM customer_entitlements ce
        LEFT JOIN orders o ON o.id = ce.order_id
        LEFT JOIN products p ON p.id = ce.product_id
        LEFT JOIN digital_assets da ON da.id = ce.asset_id
        WHERE ce.customer_account_id = ? AND ce.status IN ('ACTIVE','AVAILABLE')
        ORDER BY ce.granted_at ASC
    ");
    $stmt->execute([$accountId]);
    $ents = $stmt->fetchAll();

    // Deduplicate by key for display (show each product once even if multiple orders)
    // But keep per-order info for orders list separately. For products view, group by asset.
    $products = [];
    $seen = [];
    foreach ($ents as $e) {
        $key = $e['entitlement_key'];
        // Map keys to display product
        if (in_array($key, ['HRMS_ACCESS','HRMS_DOWNLOAD'], true)) {
            $displayKey = 'HRMS';
            $desc = 'Workforce Management — Employees, Attendance, Leave, Tasks, Reports';
            $assetKey = 'HRMS_PACKAGE';
        } elseif (in_array($key, ['GATEPASS_ACCESS','GATEPASS_DOWNLOAD'], true)) {
            $displayKey = 'GATEPASS';
            $desc = 'Digital Gate Pass — Visitor registration, approvals, entry/exit';
            $assetKey = 'GATEPASS_PACKAGE';
        } elseif ($key === 'CUSTOM_WEBSITE_PROJECT') {
            $displayKey = 'CUSTOM_WEBSITE';
            $desc = 'Custom Website / Web App — Customer-specific project';
            $assetKey = null;
        } elseif ($key === 'CUSTOM_APPLICATION_PROJECT') {
            $displayKey = 'CUSTOM_APP';
            $desc = 'Custom Application — Customer-specific deliverable';
            $assetKey = null;
        } elseif ($key === 'SEO_STARTER_SERVICE') {
            $displayKey = 'SEO_STARTER';
            $desc = 'SEO Optimization Starter — 1 Month. Technical audit, on-page, keyword, local & monthly report.';
            $assetKey = null;
        } elseif ($key === 'DIGITAL_MARKETING_STARTER_SERVICE') {
            $displayKey = 'DM_STARTER';
            $desc = 'Digital Marketing Starter — 1 Month. Campaign strategy & setup. Ad spend separate.';
            $assetKey = null;
        } elseif ($key === 'BRANDING_STARTER_PROJECT') {
            $displayKey = 'BRANDING_STARTER';
            $desc = 'Branding & Online Presence Starter — One-time. Core identity & digital touchpoints.';
            $assetKey = null;
        } else continue;

        if (isset($seen[$displayKey])) continue;
        $seen[$displayKey] = true;

        $hasDownload = in_array($key, ['HRMS_DOWNLOAD','GATEPASS_DOWNLOAD'], true) || isset($seen[$displayKey.'_dl']);
        // Check if any of the group has download entitlement
        $hasDownload = false;
        foreach ($ents as $chk) {
            if ($displayKey === 'HRMS' && in_array($chk['entitlement_key'], ['HRMS_DOWNLOAD'], true)) $hasDownload = true;
            if ($displayKey === 'GATEPASS' && in_array($chk['entitlement_key'], ['GATEPASS_DOWNLOAD'], true)) $hasDownload = true;
        }
        // For custom projects, download only when deliverable READY (checked via deliverables)
        $isProject = in_array($displayKey, ['CUSTOM_WEBSITE','CUSTOM_APP'], true);
        $isService = in_array($displayKey, ['SEO_STARTER','DM_STARTER','BRANDING_STARTER'], true);

        $serviceNames = [
            'SEO_STARTER' => 'SEO Optimization Starter',
            'DM_STARTER' => 'Digital Marketing Starter',
            'BRANDING_STARTER' => 'Branding & Online Presence Starter',
        ];

        $statusForNew = $isProject ? 'PROJECT' : ($isService ? 'SERVICE' : 'AVAILABLE');
        $productName = $serviceNames[$displayKey] ?? ($displayKey === 'HRMS' ? 'HRMS' : ($displayKey === 'GATEPASS' ? 'Digital Gate Pass' : ($displayKey === 'CUSTOM_WEBSITE' ? 'Custom Website / Web App' : 'Custom Application')));

        $products[] = [
            'key' => $displayKey,
            'name' => $productName,
            'description' => $desc,
            'asset_key' => $assetKey,
            'status' => $statusForNew,
            'has_download' => $isProject || $isService ? false : $hasDownload,
            'entitlement_keys' => [$key],
        ];
    }

    // For custom projects, override has_download based on deliverables READY
    // Fetch deliverables for this account
    $dstmt = $db->prepare("
        SELECT id, name, deliverable_type, status, version FROM order_deliverables
        WHERE customer_account_id = ? ORDER BY created_at ASC
    ");
    $dstmt->execute([$accountId]);
    $deliverables = $dstmt->fetchAll();
    // If no customer_account_id linked (legacy), fallback to order-based via entitlements order_id
    if (empty($deliverables)) {
        $dstmt = $db->prepare("
            SELECT od.id, od.name, od.deliverable_type, od.status, od.version FROM order_deliverables od
            JOIN customer_entitlements ce ON ce.order_id = od.order_id
            WHERE ce.customer_account_id = ? GROUP BY od.id ORDER BY od.created_at ASC
        ");
        $dstmt->execute([$accountId]);
        $deliverables = $dstmt->fetchAll();
    }

    foreach ($products as &$p) {
        if ($p['key'] === 'CUSTOM_WEBSITE') {
            foreach ($deliverables as $d) {
                if ($d['deliverable_type'] === 'CUSTOM_WEBSITE' || $d['deliverable_type'] === 'CUSTOM_WEB_APP') {
                    $p['status'] = $d['status'];
                    $p['has_download'] = ($d['status'] === 'READY');
                    $p['deliverable_id'] = (int)$d['id'];
                    break;
                }
            }
            if ($p['status'] === 'PROJECT') $p['status'] = 'REQUIREMENT_REVIEW';
        }
        if ($p['key'] === 'CUSTOM_APP') {
            foreach ($deliverables as $d) {
                if ($d['deliverable_type'] === 'CUSTOM_APPLICATION') {
                    $p['status'] = $d['status'];
                    $p['has_download'] = ($d['status'] === 'READY');
                    $p['deliverable_id'] = (int)$d['id'];
                    break;
                }
            }
            if ($p['status'] === 'PROJECT') $p['status'] = 'REQUIREMENT_REVIEW';
        }
    }

    Response::success([
        'products' => $products,
        'deliverables' => $deliverables,
        'entitlements_raw' => $ents,
    ]);
} catch (\Exception $e) {
    throw $e;
}

<?php
// backend/api/downloads/file.php
// GET /api/downloads/file.php?token=RAW_TOKEN
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Security;
use Ngspl\Api\Fulfillment;

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'error' => ['code' => 'METHOD_NOT_ALLOWED', 'message' => 'Method not allowed.']]);
    exit;
}

$rawToken = $_GET['token'] ?? '';

if (empty($rawToken) || strlen($rawToken) < 32) {
    http_response_code(400);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'error' => ['code' => 'INVALID_TOKEN', 'message' => 'Download token is missing or invalid.']]);
    exit;
}

try {
    $db = Database::getConnection();
    $hash = Security::hashToken($rawToken);

    $stmt = $db->prepare("
        SELECT dt.id, dt.order_id, dt.asset_id, dt.deliverable_id, dt.expires_at, dt.used_at, dt.revoked_at,
               o.status as order_status, o.public_id as order_public_id
        FROM download_tokens dt
        JOIN orders o ON o.id = dt.order_id
        WHERE dt.token_hash = ?
        LIMIT 1
    ");
    $stmt->execute([$hash]);
    $token = $stmt->fetch();

    if (!$token) {
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'error' => ['code' => 'TOKEN_NOT_FOUND', 'message' => 'Download token not found or expired.']]);
        exit;
    }

    // Validate token state
    if ($token['revoked_at'] !== null) {
        Fulfillment::logDownload($db, (int) $token['order_id'], $token['asset_id'] ? (int) $token['asset_id'] : null, $token['deliverable_id'] ? (int) $token['deliverable_id'] : null, (int) $token['id'], 'DENIED', 'TOKEN_REVOKED');
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'error' => ['code' => 'TOKEN_REVOKED', 'message' => 'Download token has been revoked.']]);
        exit;
    }

    if (strtotime($token['expires_at']) < time()) {
        Fulfillment::logDownload($db, (int) $token['order_id'], $token['asset_id'] ? (int) $token['asset_id'] : null, $token['deliverable_id'] ? (int) $token['deliverable_id'] : null, (int) $token['id'], 'EXPIRED', 'TOKEN_EXPIRED');
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'error' => ['code' => 'TOKEN_EXPIRED', 'message' => 'Download token has expired. Please request a new download link.']]);
        exit;
    }

    // Validate order PAID
    if ($token['order_status'] !== 'PAID') {
        Fulfillment::logDownload($db, (int) $token['order_id'], $token['asset_id'] ? (int) $token['asset_id'] : null, $token['deliverable_id'] ? (int) $token['deliverable_id'] : null, (int) $token['id'], 'DENIED', 'ORDER_NOT_PAID');
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'error' => ['code' => 'ORDER_NOT_PAID', 'message' => 'Order payment not verified. Download disabled.']]);
        exit;
    }

    $filePath = null;
    $downloadFilename = null;
    $asset = null;

    // Resolve file path for asset or deliverable
    if ($token['asset_id']) {
        // Verify entitlement AVAILABLE
        $entStmt = $db->prepare("SELECT status FROM order_entitlements WHERE order_id = ? AND asset_id = ? LIMIT 1");
        $entStmt->execute([$token['order_id'], $token['asset_id']]);
        $entStatus = $entStmt->fetchColumn();
        if ($entStatus !== 'AVAILABLE') {
            Fulfillment::logDownload($db, (int) $token['order_id'], (int) $token['asset_id'], null, (int) $token['id'], 'DENIED', 'ENTITLEMENT_NOT_AVAILABLE');
            http_response_code(403);
            header('Content-Type: application/json');
            echo json_encode(['success' => false, 'error' => ['code' => 'FORBIDDEN', 'message' => 'You do not have access to this download.']]);
            exit;
        }

        $aStmt = $db->prepare("SELECT file_path, asset_name, asset_key, version FROM digital_assets WHERE id = ? LIMIT 1");
        $aStmt->execute([$token['asset_id']]);
        $asset = $aStmt->fetch();
        if (!$asset) {
            http_response_code(404);
            header('Content-Type: application/json');
            echo json_encode(['success' => false, 'error' => ['code' => 'ASSET_NOT_FOUND', 'message' => 'Requested file not found.']]);
            exit;
        }
        $filePath = $asset['file_path'];
        $safeKey = preg_replace('/[^a-zA-Z0-9-_]/', '-', $asset['asset_key']);
        $downloadFilename = $safeKey . '-v' . ($asset['version'] ?? '1.0') . '.zip';
    } elseif ($token['deliverable_id']) {
        $dStmt = $db->prepare("SELECT file_path, name, deliverable_type, status FROM order_deliverables WHERE id = ? AND order_id = ? LIMIT 1");
        $dStmt->execute([$token['deliverable_id'], $token['order_id']]);
        $del = $dStmt->fetch();
        if (!$del || $del['status'] !== 'READY') {
            Fulfillment::logDownload($db, (int) $token['order_id'], null, (int) $token['deliverable_id'], (int) $token['id'], 'DENIED', 'DELIVERABLE_NOT_READY');
            http_response_code(403);
            header('Content-Type: application/json');
            echo json_encode(['success' => false, 'error' => ['code' => 'DELIVERABLE_NOT_READY', 'message' => 'This deliverable is still in preparation.']]);
            exit;
        }
        if (empty($del['file_path'])) {
            http_response_code(404);
            header('Content-Type: application/json');
            echo json_encode(['success' => false, 'error' => ['code' => 'FILE_NOT_READY', 'message' => 'File not yet available. Our team will prepare it shortly.']]);
            exit;
        }
        $filePath = $del['file_path'];
        $safeName = preg_replace('/[^a-zA-Z0-9-_]/', '-', $del['name']);
        $downloadFilename = $safeName . '.zip';
    } else {
        http_response_code(400);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'error' => ['code' => 'INVALID_TOKEN_PURPOSE', 'message' => 'Invalid download token.']]);
        exit;
    }

    // Prevent directory traversal: resolve to private_downloads root
    // Do not expose filesystem paths
    $privateBase = realpath(__DIR__ . '/../../private_downloads');
    // If private_downloads does not exist locally, use fallback
    if ($privateBase === false) {
        $privateBase = __DIR__ . '/../../private_downloads';
    }

    // Normalize file path: it may be absolute like /private_downloads/... or relative
    // We ensure it does not contain .. and is within private_downloads or fallback
    if (strpos($filePath, '..') !== false) {
        Fulfillment::logDownload($db, (int) $token['order_id'], $token['asset_id'] ? (int) $token['asset_id'] : null, $token['deliverable_id'] ? (int) $token['deliverable_id'] : null, (int) $token['id'], 'DENIED', 'PATH_TRAVERSAL');
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'error' => ['code' => 'FORBIDDEN', 'message' => 'Access denied.']]);
        exit;
    }

    // Resolve actual filesystem path
    // GoDaddy structure: /home/CPANEL_USER/private_downloads/... -> locally: backend/private_downloads/...
    $resolvedPath = null;
    $candidates = [
        $filePath,
        __DIR__ . '/../../' . ltrim($filePath, '/'),
        __DIR__ . '/../../../' . ltrim($filePath, '/'),
        realpath(__DIR__ . '/../../private_downloads') ? realpath(__DIR__ . '/../../private_downloads') . '/' . basename($filePath) : null,
    ];

    foreach ($candidates as $cand) {
        if ($cand && file_exists($cand) && is_file($cand)) {
            $resolvedPath = $cand;
            break;
        }
    }

    // If file does not exist, return 404 without leaking path
    if (!$resolvedPath) {
        // Check if it's a placeholder/demo: if file not found, create a demo response for QA
        // In production, this should be 404
        $hasPhysicalFile = false;
        // For engineering QA without real ZIPs, return JSON explaining file not yet deployed
        Fulfillment::logDownload($db, (int) $token['order_id'], $token['asset_id'] ? (int) $token['asset_id'] : null, $token['deliverable_id'] ? (int) $token['deliverable_id'] : null, (int) $token['id'], 'FAILED', 'FILE_NOT_FOUND');
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'error' => ['code' => 'FILE_NOT_FOUND', 'message' => 'Download file not found on server. Please contact support.']]);
        exit;
    }

    // Mark token used (optional one-time logic - we keep it reusable until expiry for UX)
    $upd = $db->prepare("UPDATE download_tokens SET used_at = NOW() WHERE id = ? AND used_at IS NULL");
    $upd->execute([$token['id']]);

    Fulfillment::logDownload($db, (int) $token['order_id'], $token['asset_id'] ? (int) $token['asset_id'] : null, $token['deliverable_id'] ? (int) $token['deliverable_id'] : null, (int) $token['id'], 'SUCCESS');

    // Stream file securely
    $filesize = filesize($resolvedPath);
    $mime = mime_content_type($resolvedPath) ?: 'application/octet-stream';
    // Force download for ZIPs
    if (str_ends_with(strtolower($downloadFilename), '.zip')) {
        $mime = 'application/zip';
    }

    header('Content-Type: ' . $mime);
    header('Content-Disposition: attachment; filename="' . $downloadFilename . '"');
    header('Content-Length: ' . $filesize);
    header('Cache-Control: private, max-age=0, must-revalidate');
    header('Pragma: private');
    header('X-Content-Type-Options: nosniff');
    header('X-Download-Token-Expires: ' . $token['expires_at']);

    // Clear output buffers
    while (ob_get_level()) {
        ob_end_clean();
    }

    readfile($resolvedPath);
    exit;

} catch (\Exception $e) {
    error_log('Download file error: ' . $e->getMessage());
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'error' => ['code' => 'INTERNAL_ERROR', 'message' => 'Unable to process download. Please try again.']]);
    exit;
}

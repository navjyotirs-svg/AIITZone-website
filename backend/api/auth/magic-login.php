<?php
// GET /api/auth/magic-login.php?token=RAW — verifies, creates session, redirects to /my-products
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\CustomerSessionService;
use Ngspl\Api\MagicLinkService;

$raw = $_GET['token'] ?? '';
if (empty($raw) || strlen($raw) < 32) {
    http_response_code(400);
    header('Content-Type: text/html; charset=utf-8');
    echo '<h1>Access Link Invalid</h1><p>The link is missing or malformed. Please request a new access link.</p><p><a href="/customer/access">Request new link</a></p>';
    exit;
}

try {
    $db = Database::getConnection();
    $account = MagicLinkService::consume($db, $raw);
    if (!$account) {
        http_response_code(403);
        header('Content-Type: text/html; charset=utf-8');
        echo '<h1>Access Link Invalid or Expired</h1><p>This link has expired, was already used, or is invalid. Please request a new secure access link.</p><p><a href="/customer/access">Request new link</a> | <a href="/my-products">Go to My Products</a></p>';
        exit;
    }

    // Create session cookie
    CustomerSessionService::createSession($db, (int)$account['id']);

    $frontend = getenv('FRONTEND_URL') ?: ($_ENV['FRONTEND_URL'] ?? $_SERVER['FRONTEND_URL'] ?? 'https://aiitzone.com');
    $redirect = rtrim($frontend, '/') . '/my-products';
    header('Location: ' . $redirect, true, 302);
    exit;
} catch (\Exception $e) {
    error_log('magic-login error: '.$e->getMessage());
    http_response_code(500);
    header('Content-Type: text/html; charset=utf-8');
    echo '<h1>Something went wrong</h1><p>Please try again or contact support.</p>';
    exit;
}

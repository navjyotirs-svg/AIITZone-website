<?php
// POST /api/auth/request-magic-link.php — body: {email}
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\CustomerAccountService;
use Ngspl\Api\MagicLinkService;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

try {
    $db = Database::getConnection();
    $payload = Validator::getJsonPayload();
    $email = trim($payload['email'] ?? '');
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        Response::error('VALIDATION_ERROR', 'Please provide a valid email address.', 400);
    }
    $normalized = CustomerAccountService::normalizeEmail($email);

    // Rate limit (always check, even if account not found, to avoid timing leak)
    if (MagicLinkService::isRateLimited($db, $normalized, $_SERVER['REMOTE_ADDR'] ?? '')) {
        Response::success(['message' => 'If an account exists for this email, an access link has been sent.']);
    }

    $account = CustomerAccountService::findByEmail($db, $email);
    // Neutral response regardless of existence (privacy)
    if (!$account) {
        // Still return success after small delay to avoid enumeration timing
        usleep(200000);
        Response::success(['message' => 'If an account exists for this email, an access link has been sent.']);
    }

    if ($account['status'] !== 'ACTIVE') {
        Response::success(['message' => 'If an account exists for this email, an access link has been sent.']);
    }

    $raw = MagicLinkService::create($db, (int)$account['id'], 'LOGIN');
    // Queue email
    MagicLinkService::queueMagicLinkEmail($db, $account, $raw);
    \Ngspl\Api\EmailService::processQueue();

    Response::success(['message' => 'If an account exists for this email, an access link has been sent.']);
} catch (\Exception $e) {
    throw $e;
}

<?php
// POST /api/customer/logout.php
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\CustomerSessionService;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

try {
    header('Cache-Control: no-store, no-cache, must-revalidate, private');
    $db = Database::getConnection();
    CustomerSessionService::revokeCurrentSession($db);
    Response::success(['message' => 'Signed out.']);
} catch (\Exception $e) {
    throw $e;
}

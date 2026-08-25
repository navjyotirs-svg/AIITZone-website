<?php
// backend/api/health.php
require_once __DIR__ . '/bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;

try {
    $db = Database::getConnection();
    // Test the connection
    $stmt = $db->query("SELECT 1");
    if ($stmt) {
        Response::success([
            'status' => 'ok',
            'database' => 'connected'
        ]);
    } else {
        Response::error('DATABASE_ERROR', 'Database query failed.', 500);
    }
} catch (\Exception $e) {
    Response::error('DATABASE_UNAVAILABLE', 'Database is disconnected or unavailable.', 500);
}

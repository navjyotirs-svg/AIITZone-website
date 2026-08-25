<?php
// backend/api/payments/LIVE_PAYMENT_READINESS_CHECK.php

require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Razorpay\Api\Api;

// Ensure this is run locally or explicitly requested
$results = [
    'timestamp' => date('c'),
    'checks' => [],
    'status' => 'PENDING'
];

try {
    $db = Database::getConnection();
    $results['checks']['database'] = ['status' => 'OK', 'message' => 'MySQL connection successful'];
} catch (\Exception $e) {
    $results['checks']['database'] = ['status' => 'FAIL', 'message' => 'MySQL connection failed'];
}

try {
    if (isset($db)) {
        $stmt = $db->prepare("SELECT COUNT(*) FROM products WHERE is_active = TRUE");
        $stmt->execute();
        $count = $stmt->fetchColumn();
        $results['checks']['products'] = ['status' => 'OK', 'message' => "Found $count active products"];
    } else {
        $results['checks']['products'] = ['status' => 'SKIP', 'message' => 'Database not available'];
    }
} catch (\Exception $e) {
    $results['checks']['products'] = ['status' => 'FAIL', 'message' => 'Products query failed'];
}

try {
    $rzpConfig = require __DIR__ . '/../config/razorpay.php';
    $mode = $rzpConfig['mode'];
    
    $keyInfo = empty($rzpConfig['key_id']) ? 'MISSING' : (strpos($rzpConfig['key_id'], 'rzp_live_') === 0 ? 'LIVE KEY DETECTED' : (strpos($rzpConfig['key_id'], 'rzp_test_') === 0 ? 'TEST KEY DETECTED' : 'UNKNOWN FORMAT'));
    
    $secretInfo = empty($rzpConfig['key_secret']) ? 'MISSING' : 'CONFIGURED (HIDDEN)';
    $webhookInfo = empty($rzpConfig['webhook_secret']) ? 'MISSING' : 'CONFIGURED (HIDDEN)';

    $results['checks']['razorpay_config'] = [
        'status' => ($mode === 'live' && $keyInfo === 'LIVE KEY DETECTED' && $secretInfo !== 'MISSING' && $webhookInfo !== 'MISSING') ? 'OK' : 'WARNING',
        'message' => "Mode: $mode, Key: $keyInfo, Secret: $secretInfo, Webhook Secret: $webhookInfo"
    ];

    if ($mode === 'live' && $keyInfo === 'LIVE KEY DETECTED') {
        try {
            $api = new Api($rzpConfig['key_id'], $rzpConfig['key_secret']);
            // A simple authenticated call to check keys without charging money
            $orders = $api->order->all(['count' => 1]);
            $results['checks']['razorpay_api'] = ['status' => 'OK', 'message' => 'Razorpay API authenticated successfully using Live Keys'];
        } catch (\Exception $e) {
            $results['checks']['razorpay_api'] = ['status' => 'FAIL', 'message' => 'Razorpay API authentication failed: ' . $e->getMessage()];
        }
    } else {
        $results['checks']['razorpay_api'] = ['status' => 'SKIP', 'message' => 'Not in Live mode or Live Key not provided'];
    }

} catch (\Exception $e) {
    $results['checks']['razorpay_config'] = ['status' => 'FAIL', 'message' => $e->getMessage()];
}

$isHttps = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');
$results['checks']['https'] = [
    'status' => $isHttps ? 'OK' : 'WARNING',
    'message' => $isHttps ? 'Connection is secure (HTTPS)' : 'Connection is insecure (HTTP) - Expected on localhost, but must be fixed for production.'
];

$allOk = true;
foreach ($results['checks'] as $check) {
    if ($check['status'] === 'FAIL') {
        $allOk = false;
        break;
    }
}

$results['status'] = $allOk ? 'READY_FOR_LIVE' : 'NEEDS_ATTENTION';

Response::success($results);

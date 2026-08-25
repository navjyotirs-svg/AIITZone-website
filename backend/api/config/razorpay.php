<?php
// backend/api/config/razorpay.php

$mode = $_ENV['RAZORPAY_MODE'] ?? 'test';
$keyId = $_ENV['RAZORPAY_KEY_ID'] ?? '';
$keySecret = $_ENV['RAZORPAY_KEY_SECRET'] ?? '';
$webhookSecret = $_ENV['RAZORPAY_WEBHOOK_SECRET'] ?? '';

if ($mode === 'live' && strpos($keyId, 'rzp_test_') === 0) {
    throw new \Exception('PAYMENT_CONFIGURATION_ERROR: Live mode requires Live keys.');
}
if ($mode === 'test' && strpos($keyId, 'rzp_live_') === 0) {
    throw new \Exception('PAYMENT_CONFIGURATION_ERROR: Test mode requires Test keys.');
}

return [
    'key_id' => $keyId,
    'key_secret' => $keySecret,
    'webhook_secret' => $webhookSecret,
    'mode' => $mode, // test or live
];

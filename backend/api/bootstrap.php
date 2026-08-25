<?php
// backend/api/bootstrap.php

require_once __DIR__ . '/../vendor/autoload.php';

use Dotenv\Dotenv;

// Load environment variables if .env exists
$dotenvPath = __DIR__ . '/../';
if (file_exists($dotenvPath . '.env')) {
    $dotenv = Dotenv::createImmutable($dotenvPath);
    $dotenv->load();
}

// Global error handling for JSON API
set_error_handler(function($errno, $errstr, $errfile, $errline) {
    if (error_reporting() === 0) {
        return false;
    }
    throw new \ErrorException($errstr, 0, $errno, $errfile, $errline);
});

set_exception_handler(function($exception) {
    // In production, do not expose stack trace
    $message = $_ENV['APP_ENV'] === 'development' ? $exception->getMessage() : 'Internal Server Error';
    
    // Log the actual error internally (omitted for brevity, could write to a file)
    error_log((string)$exception);
    
    \Ngspl\Api\Response::error('INTERNAL_ERROR', $message, 500);
});

// Set default timezone
date_default_timezone_set('UTC');

// CORS Handling - dynamic for local dev (supports 3000/3001 auto) + env whitelist
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001'];
// DEV_ALLOWED_ORIGINS env: comma-separated list (e.g. http://localhost:3000,http://localhost:3001)
$devAllowed = $_ENV['DEV_ALLOWED_ORIGINS'] ?? $_ENV['ALLOWED_ORIGINS'] ?? '';
if ($devAllowed) {
    foreach (explode(',', $devAllowed) as $o) {
        $o = trim($o);
        if ($o !== '' && !in_array($o, $allowedOrigins, true)) $allowedOrigins[] = $o;
    }
}
// Add FRONTEND_URL / NEXT_PUBLIC_SITE_URL origins if set
foreach (['FRONTEND_URL','NEXT_PUBLIC_SITE_URL','NEXT_PUBLIC_API_BASE_URL'] as $envKey) {
    $frontendUrl = $_ENV[$envKey] ?? '';
    if ($frontendUrl) {
        $parsed = parse_url($frontendUrl);
        if (!empty($parsed['scheme']) && !empty($parsed['host'])) {
            $originCandidate = $parsed['scheme'] . '://' . $parsed['host'];
            if (!empty($parsed['port'])) $originCandidate .= ':' . $parsed['port'];
            if (!in_array($originCandidate, $allowedOrigins, true)) $allowedOrigins[] = $originCandidate;
        }
    }
}
// Production domains — AIITZone canonical + legacy Navjyoti for transition (301 window)
$allowedOrigins[] = 'https://aiitzone.com';
$allowedOrigins[] = 'https://www.aiitzone.com';
$allowedOrigins[] = 'https://navjyotitechnologies.com';
$allowedOrigins[] = 'https://www.navjyotitechnologies.com';
$allowedOrigins[] = 'http://148.66.158.25';
$allowedOrigins[] = 'https://148.66.158.25';
// Deduplicate
$allowedOrigins = array_unique($allowedOrigins);

// ---------------------------------------------------------
// PHASE 4 & 8: PRODUCTION SECURITY HEADERS
// ---------------------------------------------------------
header("X-Content-Type-Options: nosniff");
header("Referrer-Policy: strict-origin-when-cross-origin");
header("X-Frame-Options: SAMEORIGIN"); // Fallback for older browsers
if ($_ENV['APP_ENV'] === 'production') {
    header("Strict-Transport-Security: max-age=31536000; includeSubDomains");
    // Explicitly allow Razorpay domains in CSP to avoid breaking checkout
    header("Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com; frame-src 'self' https://api.razorpay.com; connect-src 'self' https://api.razorpay.com https://*.razorpay.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.razorpay.com;");
}

if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
    header("Access-Control-Allow-Credentials: true");
    header("Vary: Origin");
}
// Always allow same-origin requests (no Origin header) for browser direct navigation
if (empty($origin)) {
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
}

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

<?php
// backend/api/pricing/request.php
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\Security;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$payload = Validator::getJsonPayload();

$missing = Validator::required($payload, ['name', 'email', 'product_slug']);
if (!empty($missing)) {
    Response::error('VALIDATION_ERROR', 'Missing required fields: ' . implode(', ', $missing), 400);
}

if (!Validator::validateEmail($payload['email'])) {
    Response::error('VALIDATION_ERROR', 'Invalid email format.', 400);
}

try {
    $db = Database::getConnection();
    
    // Verify product exists
    $stmt = $db->prepare("SELECT name FROM products WHERE slug = ? AND is_active = TRUE");
    $stmt->execute([$payload['product_slug']]);
    $product = $stmt->fetch();
    
    if (!$product) {
        Response::error('INVALID_PRODUCT', 'The requested product does not exist or is inactive.', 400);
    }
    
    $publicId = Security::generateUuid();
    $reference = Security::generateReference('NGS-PR');
    
    $name = Security::sanitizeText($payload['name']);
    $email = Security::sanitizeText($payload['email']);
    $phone = Security::sanitizeText($payload['phone'] ?? null);
    $company = Security::sanitizeText($payload['company'] ?? null);
    $message = Security::sanitizeText($payload['message'] ?? null);
    
    // Convert configuration array to JSON string safely if it exists
    $configurationJson = isset($payload['configuration']) && is_array($payload['configuration']) 
        ? json_encode($payload['configuration']) 
        : null;
        
    $stmt = $db->prepare("
        INSERT INTO contact_inquiries 
        (public_id, reference_number, name, email, phone, company, intent, product_slug, enquiry_type, configuration_json, message, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, 'Pricing Request', ?, 'PRICING_REQUEST', ?, ?, NOW(), NOW())
    ");
    
    $stmt->execute([
        $publicId,
        $reference,
        $name,
        $email,
        $phone,
        $company,
        $payload['product_slug'],
        $configurationJson,
        $message
    ]);
    
    $emailPayload = json_encode([
        'reference' => $reference,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'company' => $company,
        'product' => $product['name'],
        'configuration' => $payload['configuration'] ?? null,
        'message' => $message
    ]);
    
    $emailStmt = $db->prepare("
        INSERT INTO email_queue 
        (template, recipient, reply_to, subject, payload_json, scheduled_at, created_at)
        VALUES (?, ?, ?, ?, ?, NOW(), NOW())
    ");
    
    $adminEmail = $_ENV['ADMIN_NOTIFICATION_EMAIL'] ?? 'future.navjyoti@gmail.com';
    $subject = "Pricing Request — {$product['name']} — {$reference}";
    
    $emailStmt->execute([
        'pricing_admin',
        $adminEmail,
        $email,
        $subject,
        $emailPayload
    ]);
    
    \Ngspl\Api\EmailService::triggerAsyncProcess();
    
    Response::success([
        'reference' => $reference,
        'message' => 'Pricing request submitted successfully. Our team will prepare your custom quotation.'
    ]);
    
} catch (\Exception $e) {
    throw $e;
}

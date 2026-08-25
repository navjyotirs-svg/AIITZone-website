<?php
// backend/api/demo/request.php
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\Security;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$payload = Validator::getJsonPayload();

$missing = Validator::required($payload, ['name', 'email']);
if (!empty($missing)) {
    Response::error('VALIDATION_ERROR', 'Missing required fields: ' . implode(', ', $missing), 400);
}

if (!Validator::validateEmail($payload['email'])) {
    Response::error('VALIDATION_ERROR', 'Invalid email format.', 400);
}

try {
    $db = Database::getConnection();
    
    $publicId = Security::generateUuid();
    $reference = Security::generateReference('NGS-DMO');
    
    $name = Security::sanitizeText($payload['name']);
    $email = Security::sanitizeText($payload['email']);
    $phone = Security::sanitizeText($payload['phone'] ?? null);
    $company = Security::sanitizeText($payload['organisation'] ?? null);
    $service = Security::sanitizeText($payload['service'] ?? 'General');
    $message = Security::sanitizeText($payload['message'] ?? null);
    
    $stmt = $db->prepare("
        INSERT INTO contact_inquiries 
        (public_id, reference_number, name, email, phone, company, intent, service, enquiry_type, message, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, 'Book Demo', ?, 'DEMO_REQUEST', ?, NOW(), NOW())
    ");
    
    $stmt->execute([
        $publicId,
        $reference,
        $name,
        $email,
        $phone,
        $company,
        $service,
        $message
    ]);
    
    $emailPayload = json_encode([
        'reference' => $reference,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'company' => $company,
        'service' => $service,
        'message' => $message
    ]);
    
    $emailStmt = $db->prepare("
        INSERT INTO email_queue 
        (template, recipient, reply_to, subject, payload_json, scheduled_at, created_at)
        VALUES (?, ?, ?, ?, ?, NOW(), NOW())
    ");
    
    $adminEmail = $_ENV['ADMIN_NOTIFICATION_EMAIL'] ?? 'future.navjyoti@gmail.com';
    $subject = "Demo Request — {$service} — {$name}";
    
    $emailStmt->execute([
        'demo_admin',
        $adminEmail,
        $email,
        $subject,
        $emailPayload
    ]);
    
    \Ngspl\Api\EmailService::triggerAsyncProcess();
    
    Response::success([
        'reference' => $reference,
        'message' => 'Demo request submitted successfully. We will reach out to schedule your demo.'
    ]);
    
} catch (\Exception $e) {
    throw $e;
}

<?php
// backend/api/contact/submit.php
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\Validator;
use Ngspl\Api\Security;

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$payload = Validator::getJsonPayload();

// Validate required fields
$missing = Validator::required($payload, ['name', 'email']);
if (!empty($missing)) {
    Response::error('VALIDATION_ERROR', 'Missing required fields: ' . implode(', ', $missing), 400);
}

if (!Validator::validateEmail($payload['email'])) {
    Response::error('VALIDATION_ERROR', 'Invalid email format.', 400);
}

try {
    $db = Database::getConnection();
    
    // Generate secure IDs
    $publicId = Security::generateUuid();
    $reference = Security::generateReference('NGS-CNT');
    
    // Prepare data
    $name = Security::sanitizeText($payload['name']);
    $email = Security::sanitizeText($payload['email']);
    $phone = Security::sanitizeText($payload['phone'] ?? null);
    $company = Security::sanitizeText($payload['company'] ?? null);
    $intent = Security::sanitizeText($payload['intent'] ?? 'General Enquiry');
    $message = Security::sanitizeText($payload['message'] ?? null);
    $sourcePage = Security::sanitizeText($payload['source_page'] ?? null);
    $city = Security::sanitizeText($payload['city'] ?? $payload['targetLocations'] ?? $payload['targetLocation'] ?? null);
    $state = Security::sanitizeText($payload['state'] ?? null);
    $website = Security::sanitizeText($payload['website'] ?? null);
    // Append website to message if not already present
    if ($website && $message && strpos($message, $website) === false) {
        $message = "Website: {$website}\n" . $message;
    }
    // Capture extra meta into message/configuration if provided
    $extraMeta = [];
    foreach (['seo_meta','marketing_meta','branding_meta','website'] as $k) {
        if (isset($payload[$k])) $extraMeta[$k] = $payload[$k];
    }
    if (!empty($extraMeta) && $message) {
        $message .= "\n\n[Meta: " . json_encode($extraMeta, JSON_UNESCAPED_SLASHES) . "]";
    }
    
    // Insert into database
    $stmt = $db->prepare("
        INSERT INTO contact_inquiries 
        (public_id, reference_number, name, email, phone, company, city, state, intent, message, source_page, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    ");
    
    $stmt->execute([
        $publicId,
        $reference,
        $name,
        $email,
        $phone,
        $company,
        $city,
        $state,
        $intent,
        $message,
        $sourcePage
    ]);
    
    // Queue email to admin
    $emailPayload = json_encode([
        'reference' => $reference,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'company' => $company,
        'intent' => $intent,
        'message' => $message,
        'source_page' => $sourcePage
    ]);
    
    $emailStmt = $db->prepare("
        INSERT INTO email_queue 
        (template, recipient, reply_to, subject, payload_json, scheduled_at, created_at)
        VALUES (?, ?, ?, ?, ?, NOW(), NOW())
    ");
    
    $adminEmail = $_ENV['ADMIN_NOTIFICATION_EMAIL'] ?? 'future.navjyoti@gmail.com';
    // Custom subjects for Digital Growth Services per spec
    $companyLabel = $company ?: 'Unknown Company';
    if (stripos($intent, 'SEO Optimization') !== false || stripos($intent, 'SEO Growth') !== false) {
        $subject = "SEO Growth Enquiry — {$companyLabel} — {$name}";
    } elseif (stripos($intent, 'Digital Marketing') !== false) {
        $subject = "Digital Marketing Enquiry — {$companyLabel} — {$name}";
    } elseif (stripos($intent, 'Branding') !== false) {
        $subject = "Branding & Digital Presence Enquiry — {$companyLabel} — {$name}";
    } else {
        $subject = "New Website Enquiry — {$intent} — {$name}";
    }
    
    $emailStmt->execute([
        'contact_admin',
        $adminEmail,
        $email,
        $subject,
        $emailPayload
    ]);
    
    \Ngspl\Api\EmailService::triggerAsyncProcess();
    
    Response::success([
        'reference' => $reference,
        'message' => 'We have received your enquiry.'
    ]);
    
} catch (\Exception $e) {
    // Let global handler catch it
    throw $e;
}

<?php
// backend/api/emails/process-queue.php
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Prevent browser access if desired (optional: check for CLI or secret key)
if (php_sapi_name() !== 'cli' && !isset($_GET['secret_cron_key'])) {
    http_response_code(403);
    exit('Forbidden');
}

$db = Database::getConnection();

// Fetch up to 10 pending or failed (with low attempts) emails
$stmt = $db->prepare("
    SELECT id, template, recipient, reply_to, subject, payload_json, attempts 
    FROM email_queue 
    WHERE (status = 'PENDING' OR (status = 'FAILED' AND attempts < 3)) 
    AND scheduled_at <= NOW()
    ORDER BY created_at ASC 
    LIMIT 10
");
$stmt->execute();
$emails = $stmt->fetchAll();

if (empty($emails)) {
    echo "No emails to process.\n";
    exit;
}

foreach ($emails as $email) {
    // Mark as processing to avoid duplicate runs picking it up
    $db->prepare("UPDATE email_queue SET status = 'PROCESSING', attempts = attempts + 1 WHERE id = ?")->execute([$email['id']]);
    
    $mail = new PHPMailer(true);
    
    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host       = $_ENV['MAIL_HOST'] ?? 'localhost';
        $mail->SMTPAuth   = true;
        $mail->Username   = $_ENV['MAIL_USERNAME'] ?? '';
        $mail->Password   = $_ENV['MAIL_PASSWORD'] ?? '';
        $mail->SMTPSecure = $_ENV['MAIL_ENCRYPTION'] ?? PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = $_ENV['MAIL_PORT'] ?? 587;
        
        $mail->setFrom($_ENV['MAIL_FROM_ADDRESS'] ?? 'noreply@yourdomain.com', $_ENV['MAIL_FROM_NAME'] ?? 'Navjyoti Global Solutions');
        $mail->addAddress($email['recipient']);
        
        if (!empty($email['reply_to'])) {
            $mail->addReplyTo($email['reply_to']);
        }
        
        $payload = json_decode($email['payload_json'], true) ?? [];
        
        // Basic HTML generation (In real app, include external HTML templates)
        $htmlBody = "<h2>{$email['subject']}</h2><table border='1' cellpadding='5' style='border-collapse:collapse;'>";
        foreach ($payload as $key => $value) {
            if (is_array($value)) $value = json_encode($value);
            $keyFormatted = ucfirst(str_replace('_', ' ', $key));
            $htmlBody .= "<tr><th>{$keyFormatted}</th><td>" . htmlspecialchars((string)$value) . "</td></tr>";
        }
        $htmlBody .= "</table>";
        
        $mail->isHTML(true);
        $mail->Subject = $email['subject'];
        $mail->Body    = $htmlBody;
        $mail->AltBody = strip_tags($htmlBody);
        
        $mail->send();
        
        // Mark as sent
        $db->prepare("UPDATE email_queue SET status = 'SENT', sent_at = NOW() WHERE id = ?")->execute([$email['id']]);
        echo "Email ID {$email['id']} sent successfully.\n";
        
    } catch (Exception $e) {
        $errorMessage = $mail->ErrorInfo;
        $db->prepare("UPDATE email_queue SET status = 'FAILED', last_error = ? WHERE id = ?")->execute([$errorMessage, $email['id']]);
        echo "Email ID {$email['id']} failed: {$errorMessage}\n";
    }
}

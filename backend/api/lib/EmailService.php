<?php
// backend/api/lib/EmailService.php
namespace Ngspl\Api;

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

class EmailService {
    
    public static function processQueue(): void {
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
            return;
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
                
                $mail->setFrom($_ENV['MAIL_FROM_ADDRESS'] ?? 'future.navjyoti@gmail.com', $_ENV['MAIL_FROM_NAME'] ?? 'Navjyoti Global Solutions');
                
                // Fallback recipient to future.navjyoti@gmail.com if empty
                $recipient = !empty($email['recipient']) ? $email['recipient'] : 'future.navjyoti@gmail.com';
                $mail->addAddress($recipient);
                
                if (!empty($email['reply_to'])) {
                    $mail->addReplyTo($email['reply_to']);
                }
                
                $payload = json_decode($email['payload_json'], true) ?? [];
                
                // Basic HTML generation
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
                
            } catch (Exception $e) {
                $errorMessage = $mail->ErrorInfo;
                $db->prepare("UPDATE email_queue SET status = 'FAILED', last_error = ? WHERE id = ?")->execute([$errorMessage, $email['id']]);
            }
        }
    }
    public static function triggerAsyncProcess(): void {
        // The built-in PHP server is single-threaded. Making a cURL request to itself 
        // will block and time out. In development, we process directly.
        if (php_sapi_name() === 'cli-server') {
            self::processQueue();
            return;
        }

        // Build the URL to the local system endpoint
        $host = $_SERVER['HTTP_HOST'] ?? 'localhost:8000';
        $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
        $url = $scheme . '://' . $host . '/api/system/process_emails.php';

        // Use cURL to trigger the endpoint asynchronously with a very short timeout
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT_MS, 200); // 200ms timeout
        curl_setopt($ch, CURLOPT_CONNECTTIMEOUT_MS, 200);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_exec($ch);
        curl_close($ch);
    }
}

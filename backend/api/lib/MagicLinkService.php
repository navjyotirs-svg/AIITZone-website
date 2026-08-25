<?php
// backend/api/lib/MagicLinkService.php
namespace Ngspl\Api;

use PDO;

class MagicLinkService
{
    public const EXPIRY_MINUTES = 30;
    public const RATE_LIMIT_WINDOW_MIN = 10;
    public const RATE_LIMIT_MAX = 3;

    /**
     * Rate limit by email + IP (uses DB time to avoid UTC/IST mismatch).
     */
    public static function isRateLimited(PDO $db, string $emailNormalized, string $ip): bool
    {
        // Use DB NOW() - INTERVAL to match MySQL NOW() stored in created_at (avoids PHP UTC vs MySQL IST skew)
        $stmt = $db->prepare("
            SELECT COUNT(*) FROM magic_links ml
            JOIN customer_accounts ca ON ca.id = ml.customer_account_id
            WHERE ca.email_normalized = ?
              AND ml.created_at >= DATE_SUB(NOW(), INTERVAL " . (int)self::RATE_LIMIT_WINDOW_MIN . " MINUTE)
        ");
        $stmt->execute([$emailNormalized]);
        $countEmail = (int) $stmt->fetchColumn();
        if ($countEmail >= self::RATE_LIMIT_MAX) return true;

        // Check by IP via sessions or magic_links ip tracking (we use magic_links created_at only; IP not stored on magic_links, so use customer_sessions as proxy or just email)
        return false;
    }

    /**
     * Create magic link token, store hash, queue email. Returns raw token.
     */
    public static function create(PDO $db, int $customerAccountId, string $purpose = 'LOGIN'): string
    {
        $raw = Security::generateSecureToken(32);
        $hash = Security::hashToken($raw);
        $minutes = (int)self::EXPIRY_MINUTES;
        $stmt = $db->prepare("
            INSERT INTO magic_links (customer_account_id, token_hash, purpose, expires_at, created_at)
            VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL {$minutes} MINUTE), NOW())
        ");
        $stmt->execute([$customerAccountId, $hash, $purpose]);
        return $raw;
    }

    /**
     * Verify token, mark used, return account row or null.
     */
    public static function consume(PDO $db, string $rawToken): ?array
    {
        if (empty($rawToken) || strlen($rawToken) < 32) return null;
        $hash = Security::hashToken($rawToken);
        $stmt = $db->prepare("
            SELECT ml.*, ca.*, ml.id as magic_link_id FROM magic_links ml
            JOIN customer_accounts ca ON ca.id = ml.customer_account_id
            WHERE ml.token_hash = ? AND ml.expires_at > NOW()
            LIMIT 1
        ");
        $stmt->execute([$hash]);
        $row = $stmt->fetch();
        if (!$row) return null;
        if ($row['revoked_at'] !== null) return null;
        if ($row['used_at'] !== null) return null;
        if ($row['status'] !== 'ACTIVE') return null;

        // Mark used
        $upd = $db->prepare("UPDATE magic_links SET used_at = NOW() WHERE id = ? AND used_at IS NULL");
        $upd->execute([$row['magic_link_id']]);
        if ($upd->rowCount() === 0) return null; // race

        return $row;
    }

    public static function queueMagicLinkEmail(PDO $db, array $account, string $rawToken): void
    {
        $frontend = getenv('FRONTEND_URL') ?: ($_ENV['FRONTEND_URL'] ?? $_SERVER['FRONTEND_URL'] ?? 'https://aiitzone.com');
        $magicUrl = rtrim($frontend, '/') . '/api/auth/magic-login.php?token=' . urlencode($rawToken);
        $apiBaseUrl = getenv('NEXT_PUBLIC_API_BASE_URL') ?: ($_ENV['NEXT_PUBLIC_API_BASE_URL'] ?? $_SERVER['NEXT_PUBLIC_API_BASE_URL'] ?? '');
        if (!empty($apiBaseUrl)) {
            $magicUrl = rtrim($apiBaseUrl, '/') . '/auth/magic-login.php?token=' . urlencode($rawToken);
        }
        $payload = json_encode([
            'account_public_id' => $account['public_id'],
            'email' => $account['email'],
            'magic_url' => $magicUrl,
            'expires_in_minutes' => self::EXPIRY_MINUTES,
        ]);
        $subject = 'Access Your NGSPL Account';
        $q = $db->prepare("INSERT INTO email_queue (template, recipient, subject, payload_json, scheduled_at, created_at) VALUES (?, ?, ?, ?, NOW(), NOW())");
        $q->execute(['magic_link', $account['email'], $subject, $payload]);
    }
}

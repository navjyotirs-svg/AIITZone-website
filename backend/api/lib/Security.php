<?php
// backend/api/lib/Security.php
namespace Ngspl\Api;

class Security {
    
    /**
     * Generate a UUID v4
     */
    public static function generateUuid(): string {
        return sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
            mt_rand(0, 0xffff), mt_rand(0, 0xffff),
            mt_rand(0, 0xffff),
            mt_rand(0, 0x0fff) | 0x4000,
            mt_rand(0, 0x3fff) | 0x8000,
            mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
        );
    }

    /**
     * Generate a unique reference number based on prefix
     * Example: NGS-CNT-20260821-XXXX
     */
    public static function generateReference(string $prefix): string {
        $date = date('Ymd');
        $random = strtoupper(substr(uniqid(), -4));
        return "{$prefix}-{$date}-{$random}";
    }

    /**
     * Sanitize basic text input
     */
    public static function sanitizeText(?string $input): ?string {
        if ($input === null) return null;
        return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
    }

    /**
     * Generate cryptographically secure random download token (64 hex chars)
     */
    public static function generateSecureToken(int $bytes = 32): string {
        return bin2hex(random_bytes($bytes));
    }

    /**
     * Hash token for storage (sha256 hex)
     */
    public static function hashToken(string $token): string {
        return hash('sha256', $token);
    }

    /**
     * Validate UUID v4 format (public_id)
     */
    public static function isValidUuid(string $uuid): bool {
        return (bool) preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i', $uuid);
    }
}

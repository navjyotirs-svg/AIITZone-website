<?php
// backend/api/lib/CustomerSessionService.php
namespace Ngspl\Api;

use PDO;

class CustomerSessionService
{
    public const COOKIE_NAME = 'ngspl_customer_session';
    public const SESSION_DAYS = 14; // portal session duration

    /**
     * Create secure session and set HttpOnly cookie. Returns raw token.
     * Enforces ONE ACTIVE SESSION: revokes all previous active sessions for this account.
     * Must be called before any output.
     */
    public static function createSession(PDO $db, int $customerAccountId): string
    {
        $rawToken = Security::generateSecureToken(32);
        $hash = Security::hashToken($rawToken);
        $expiresAt = date('Y-m-d H:i:s', strtotime('+' . self::SESSION_DAYS . ' days'));
        $ip = $_SERVER['REMOTE_ADDR'] ?? null;
        $ua = substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 500);

        $needsCommit = false;
        if (!$db->inTransaction()) {
            $db->beginTransaction();
            $needsCommit = true;
        }
        try {
            // REVOKE all previous active sessions for this account (enforce max 1 active)
            $revoke = $db->prepare("
                UPDATE customer_sessions
                SET revoked_at = NOW()
                WHERE customer_account_id = ?
                  AND revoked_at IS NULL
            ");
            $revoke->execute([$customerAccountId]);

            $stmt = $db->prepare("
                INSERT INTO customer_sessions (customer_account_id, session_token_hash, expires_at, created_at, ip_address, user_agent)
                VALUES (?, ?, ?, NOW(), ?, ?)
            ");
            $stmt->execute([$customerAccountId, $hash, $expiresAt, $ip, $ua]);

            // touch last_login
            CustomerAccountService::touchLogin($db, $customerAccountId);

            if ($needsCommit) $db->commit();
        } catch (\Exception $e) {
            if ($needsCommit && $db->inTransaction()) $db->rollBack();
            throw $e;
        }

        self::setCookie($rawToken, $expiresAt);

        error_log(sprintf("[session] created account_id=%d expires=%s ip=%s", $customerAccountId, $expiresAt, $ip ?? "null"));

        return $rawToken;
    }

    public static function setCookie(string $rawToken, string $expiresAt): void
    {
        $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
        // Local dev: allow non-secure
        $secure = $isHttps;
        // In production, always Secure
        if (($_ENV['APP_ENV'] ?? '') === 'production') {
            $secure = true;
        }
        $expireTs = strtotime($expiresAt);
        $isLocal = in_array($_SERVER['HTTP_HOST'] ?? '', ['localhost:3000','localhost:8000','127.0.0.1:3000','127.0.0.1:8000'], true);
        // For local cross-port (3000 -> 8000) we need SameSite=None and Secure handling; but for same-site fallback we use Lax
        $sameSite = $isLocal ? 'Lax' : 'Lax';

        // PHP 7.3+ array options
        $options = [
            'expires' => $expireTs,
            'path' => '/',
            'domain' => '',
            'secure' => $secure,
            'httponly' => true,
            'samesite' => $sameSite,
        ];

        // Fallback for older PHP without samesite support in setcookie array: use header
        if (PHP_VERSION_ID >= 70300) {
            setcookie(self::COOKIE_NAME, $rawToken, $options);
        } else {
            $header = sprintf(
                '%s=%s; Path=/; HttpOnly; SameSite=%s%s; Expires=%s',
                self::COOKIE_NAME,
                urlencode($rawToken),
                $sameSite,
                $secure ? '; Secure' : '',
                gmdate('D, d M Y H:i:s T', $expireTs)
            );
            header('Set-Cookie: ' . $header, false);
        }
    }

    public static function clearCookie(): void
    {
        $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');
        $options = [
            'expires' => time() - 3600,
            'path' => '/',
            'domain' => '',
            'secure' => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax',
        ];
        if (PHP_VERSION_ID >= 70300) {
            setcookie(self::COOKIE_NAME, '', $options);
        } else {
            setcookie(self::COOKIE_NAME, '', time() - 3600, '/');
        }
        // Also unset from superglobal for current request
        unset($_COOKIE[self::COOKIE_NAME]);
    }

    /**
     * Resolve authenticated account from cookie. Returns account array or null.
     */
    public static function getAuthenticatedAccount(PDO $db): ?array
    {
        $raw = $_COOKIE[self::COOKIE_NAME] ?? '';
        if (empty($raw) || strlen($raw) < 32) {
            return null;
        }
        $hash = Security::hashToken($raw);
        $stmt = $db->prepare("
            SELECT cs.id as session_id, cs.expires_at, cs.revoked_at, ca.*
            FROM customer_sessions cs
            JOIN customer_accounts ca ON ca.id = cs.customer_account_id
            WHERE cs.session_token_hash = ?
            LIMIT 1
        ");
        $stmt->execute([$hash]);
        $row = $stmt->fetch();
        if (!$row) return null;
        if ($row['revoked_at'] !== null) return null;
        if (strtotime($row['expires_at']) < time()) return null;
        if ($row['status'] !== 'ACTIVE') return null;

        // Update last_used_at
        $upd = $db->prepare("UPDATE customer_sessions SET last_used_at = NOW() WHERE id = ?");
        $upd->execute([$row['session_id']]);

        return $row;
    }

    public static function revokeSession(PDO $db, string $rawToken): void
    {
        $hash = Security::hashToken($rawToken);
        $stmt = $db->prepare("UPDATE customer_sessions SET revoked_at = NOW() WHERE session_token_hash = ?");
        $stmt->execute([$hash]);
    }

    public static function revokeCurrentSession(PDO $db): void
    {
        $raw = $_COOKIE[self::COOKIE_NAME] ?? '';
        if (!empty($raw)) {
            self::revokeSession($db, $raw);
        }
        self::clearCookie();
    }
}

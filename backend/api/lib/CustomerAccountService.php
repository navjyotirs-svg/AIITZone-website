<?php
// backend/api/lib/CustomerAccountService.php
namespace Ngspl\Api;

use PDO;

class CustomerAccountService
{
    /**
     * Normalize email for unique lookup (lowercase trimmed)
     */
    public static function normalizeEmail(string $email): string
    {
        return strtolower(trim($email));
    }

    /**
     * Idempotent create or link customer account from a PAID order.
     * Returns customer_account row array.
     */
    public static function createOrLinkFromPaidOrder(PDO $db, int $orderId): array
    {
        // Load order + customer
        $stmt = $db->prepare("
            SELECT o.id as order_id, o.customer_id, c.email, c.name
            FROM orders o
            JOIN customers c ON c.id = o.customer_id
            WHERE o.id = ?
            LIMIT 1
        ");
        $stmt->execute([$orderId]);
        $row = $stmt->fetch();
        if (!$row) {
            throw new \RuntimeException('Order/customer not found for account creation');
        }

        $email = $row['email'];
        $normalized = self::normalizeEmail($email);
        if (empty($normalized) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new \RuntimeException('Invalid customer email for account creation');
        }

        // Try find existing account by normalized email
        $stmt = $db->prepare("SELECT * FROM customer_accounts WHERE email_normalized = ? LIMIT 1");
        $stmt->execute([$normalized]);
        $account = $stmt->fetch();

        if ($account) {
            // Ensure customer_id linkage is correct; if mismatch, keep original account's customer_id
            // Update last_login tracking later; just return
            return $account;
        }

        // Create new account
        $publicId = Security::generateUuid();
        $now = date('Y-m-d H:i:s');
        $ins = $db->prepare("
            INSERT INTO customer_accounts (public_id, customer_id, email, email_normalized, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, 'ACTIVE', ?, ?)
        ");
        $ins->execute([$publicId, $row['customer_id'], $email, $normalized, $now, $now]);

        $accountId = (int) $db->lastInsertId();
        $stmt = $db->prepare("SELECT * FROM customer_accounts WHERE id = ? LIMIT 1");
        $stmt->execute([$accountId]);
        $account = $stmt->fetch();
        if (!$account) {
            throw new \RuntimeException('Failed to create customer account');
        }
        return $account;
    }

    /**
     * Find account by email (normalized)
     */
    public static function findByEmail(PDO $db, string $email): ?array
    {
        $normalized = self::normalizeEmail($email);
        $stmt = $db->prepare("SELECT * FROM customer_accounts WHERE email_normalized = ? LIMIT 1");
        $stmt->execute([$normalized]);
        $account = $stmt->fetch();
        return $account ?: null;
    }

    public static function findById(PDO $db, int $accountId): ?array
    {
        $stmt = $db->prepare("SELECT * FROM customer_accounts WHERE id = ? LIMIT 1");
        $stmt->execute([$accountId]);
        $account = $stmt->fetch();
        return $account ?: null;
    }

    public static function touchLogin(PDO $db, int $accountId): void
    {
        $stmt = $db->prepare("UPDATE customer_accounts SET last_login_at = NOW(), updated_at = NOW() WHERE id = ?");
        $stmt->execute([$accountId]);
    }
}

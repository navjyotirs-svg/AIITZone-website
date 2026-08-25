-- 020_create_magic_links.sql
-- Passwordless magic links (single-use, time-limited, revocable)

CREATE TABLE IF NOT EXISTS magic_links (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    customer_account_id BIGINT UNSIGNED NOT NULL,
    token_hash VARCHAR(64) NOT NULL,
    purpose ENUM('LOGIN','PURCHASE_ACCESS','EMAIL_VERIFY') NOT NULL DEFAULT 'LOGIN',
    expires_at DATETIME NOT NULL,
    used_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    revoked_at DATETIME NULL,
    UNIQUE KEY uq_token_hash (token_hash),
    INDEX idx_account_id (customer_account_id),
    INDEX idx_expires_at (expires_at),
    FOREIGN KEY (customer_account_id) REFERENCES customer_accounts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

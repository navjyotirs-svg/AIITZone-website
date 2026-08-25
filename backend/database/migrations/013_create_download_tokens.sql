-- 013_create_download_tokens.sql

CREATE TABLE IF NOT EXISTS download_tokens (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    token_hash VARCHAR(64) NOT NULL,
    order_id BIGINT UNSIGNED NOT NULL,
    asset_id BIGINT UNSIGNED NULL,
    deliverable_id BIGINT UNSIGNED NULL,
    expires_at DATETIME NOT NULL,
    used_at DATETIME NULL,
    revoked_at DATETIME NULL,
    purpose ENUM('DOWNLOAD', 'VIEW') NOT NULL DEFAULT 'DOWNLOAD',
    created_at DATETIME NOT NULL,
    INDEX (token_hash),
    INDEX (order_id),
    INDEX (asset_id),
    INDEX (expires_at),
    UNIQUE INDEX (token_hash)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create index for order-based token lookup (time-bound)
CREATE INDEX idx_download_tokens_order_expires ON download_tokens (order_id, expires_at, revoked_at);
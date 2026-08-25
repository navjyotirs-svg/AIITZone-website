-- 021_create_customer_entitlements.sql
-- Customer-scoped entitlements (authoritative for /my-products). Prevents frontend trust.

CREATE TABLE IF NOT EXISTS customer_entitlements (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    customer_account_id BIGINT UNSIGNED NOT NULL,
    order_id BIGINT UNSIGNED NOT NULL,
    order_item_id BIGINT UNSIGNED NULL,
    product_id BIGINT UNSIGNED NULL,
    asset_id BIGINT UNSIGNED NULL,
    entitlement_key VARCHAR(64) NOT NULL,
    status ENUM('PENDING','ACTIVE','AVAILABLE','REVOKED','EXPIRED') NOT NULL DEFAULT 'ACTIVE',
    granted_at DATETIME NOT NULL,
    expires_at DATETIME NULL,
    revoked_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    UNIQUE KEY uq_customer_order_key (customer_account_id, order_id, entitlement_key),
    INDEX idx_customer_id (customer_account_id),
    INDEX idx_order_id (order_id),
    INDEX idx_status (status),
    INDEX idx_key (entitlement_key),
    FOREIGN KEY (customer_account_id) REFERENCES customer_accounts(id) ON DELETE CASCADE,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (order_item_id) REFERENCES order_items(id) ON DELETE SET NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
    FOREIGN KEY (asset_id) REFERENCES digital_assets(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

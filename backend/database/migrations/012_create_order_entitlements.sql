-- 012_create_order_entitlements.sql

CREATE TABLE IF NOT EXISTS order_entitlements (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT UNSIGNED NOT NULL,
    order_item_id BIGINT UNSIGNED NULL,
    asset_id BIGINT UNSIGNED NULL,
    entitlement_type ENUM('PRODUCT', 'DELIVERABLE', 'ADD_ON') NOT NULL DEFAULT 'PRODUCT',
    status ENUM('PENDING', 'AVAILABLE', 'REVOKED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    available_at DATETIME NULL,
    expires_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    INDEX (order_id),
    INDEX (asset_id),
    INDEX (entitlement_type, status),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (asset_id) REFERENCES digital_assets(id) ON DELETE SET NULL,
    FOREIGN KEY (order_item_id) REFERENCES order_items(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create index for entitlement lookup by order
CREATE INDEX idx_order_entitlements_order ON order_entitlements (order_id, status);
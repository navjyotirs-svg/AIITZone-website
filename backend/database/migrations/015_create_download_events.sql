-- 015_create_download_events.sql

CREATE TABLE IF NOT EXISTS download_events (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT UNSIGNED NOT NULL,
    asset_id BIGINT UNSIGNED NULL,
    deliverable_id BIGINT UNSIGNED NULL,
    token_id BIGINT UNSIGNED NULL,
    result ENUM('SUCCESS', 'FAILED', 'DENIED', 'EXPIRED') NOT NULL,
    ip_address VARCHAR(45) NULL,
    user_agent VARCHAR(500) NULL,
    error_code VARCHAR(100) NULL,
    downloaded_at DATETIME NOT NULL,
    INDEX (order_id),
    INDEX (asset_id),
    INDEX (result),
    INDEX (downloaded_at),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (asset_id) REFERENCES digital_assets(id) ON DELETE SET NULL,
    FOREIGN KEY (deliverable_id) REFERENCES order_deliverables(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

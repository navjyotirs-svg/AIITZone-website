-- 011_create_digital_assets.sql

CREATE TABLE IF NOT EXISTS digital_assets (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id VARCHAR(36) UNIQUE NOT NULL,
    product_id BIGINT UNSIGNED NULL,
    asset_key VARCHAR(50) NOT NULL,
    asset_name VARCHAR(190) NOT NULL,
    asset_type ENUM('ZIP', 'EXE', 'PDF', 'DOCUMENT', 'SOURCE', 'CONFIG') NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    version VARCHAR(20) NULL DEFAULT '1.0',
    is_active BOOLEAN DEFAULT TRUE,
    download_count INT UNSIGNED NOT NULL DEFAULT 0,
    max_downloads INT UNSIGNED NULL,
    expires_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    INDEX (public_id),
    INDEX (asset_key),
    INDEX (product_id),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index for version-based queries
CREATE INDEX idx_digital_assets_active_version ON digital_assets (asset_key, version, is_active, expires_at);
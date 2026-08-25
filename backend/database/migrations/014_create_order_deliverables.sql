-- 014_create_order_deliverables.sql

CREATE TABLE IF NOT EXISTS order_deliverables (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(190) NOT NULL,
    deliverable_type ENUM('CUSTOM_WEBSITE', 'CUSTOM_WEB_APP', 'CUSTOM_APPLICATION', 'DOCUMENTATION', 'SOURCE_PACKAGE') NOT NULL,
    file_path VARCHAR(500) NULL,
    status ENUM('REQUIREMENT_REVIEW', 'IN_PROGRESS', 'READY', 'DELIVERED') NOT NULL DEFAULT 'REQUIREMENT_REVIEW',
    available_at DATETIME NULL,
    administrator_notes TEXT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    INDEX (order_id),
    INDEX (deliverable_type, status),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create index for deliverable lookup by order
CREATE INDEX idx_order_deliverables_order ON order_deliverables (order_id, status);
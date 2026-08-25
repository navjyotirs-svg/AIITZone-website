-- 003_create_orders.sql

CREATE TABLE IF NOT EXISTS orders (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id VARCHAR(36) UNIQUE NOT NULL,
    order_number VARCHAR(100) UNIQUE NOT NULL,
    customer_id BIGINT UNSIGNED NOT NULL,
    currency VARCHAR(3) DEFAULT 'INR',
    subtotal_paise INT UNSIGNED NOT NULL,
    tax_paise INT UNSIGNED NOT NULL DEFAULT 0,
    total_paise INT UNSIGNED NOT NULL,
    status ENUM('DRAFT', 'PENDING_PAYMENT', 'PAYMENT_PROCESSING', 'PAID', 'PAYMENT_FAILED', 'CANCELLED', 'REFUNDED') NOT NULL DEFAULT 'DRAFT',
    configuration_json JSON,
    source VARCHAR(100),
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    INDEX (order_number),
    INDEX (customer_id),
    INDEX (status),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

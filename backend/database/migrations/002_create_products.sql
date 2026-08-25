-- 002_create_products.sql

CREATE TABLE IF NOT EXISTS products (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(190) NOT NULL,
    category VARCHAR(100),
    description TEXT,
    pricing_type ENUM('FIXED', 'RANGE', 'CUSTOM') NOT NULL,
    currency VARCHAR(3) DEFAULT 'INR',
    price_amount_paise INT UNSIGNED NULL,
    minimum_amount_paise INT UNSIGNED NULL,
    maximum_amount_paise INT UNSIGNED NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

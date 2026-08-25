-- 001_create_customers.sql

CREATE TABLE IF NOT EXISTS customers (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id VARCHAR(36) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(30),
    company VARCHAR(190),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100) DEFAULT 'India',
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    INDEX (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
-- 004_create_order_items.sql

CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT UNSIGNED NOT NULL,
    product_id BIGINT UNSIGNED NOT NULL,
    product_slug_snapshot VARCHAR(100) NOT NULL,
    product_name_snapshot VARCHAR(190) NOT NULL,
    configuration_json JSON,
    unit_amount_paise INT UNSIGNED NOT NULL,
    quantity INT UNSIGNED NOT NULL DEFAULT 1,
    line_total_paise INT UNSIGNED NOT NULL,
    created_at DATETIME NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 005_create_payment_attempts.sql

CREATE TABLE IF NOT EXISTS payment_attempts (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id VARCHAR(36) UNIQUE NOT NULL,
    order_id BIGINT UNSIGNED NOT NULL,
    provider VARCHAR(50) NOT NULL DEFAULT 'RAZORPAY',
    provider_order_id VARCHAR(100) NOT NULL,
    provider_payment_id VARCHAR(100) NULL,
    provider_signature VARCHAR(255) NULL,
    amount_paise INT UNSIGNED NOT NULL,
    currency VARCHAR(3) DEFAULT 'INR',
    status VARCHAR(50) NOT NULL,
    signature_verified BOOLEAN DEFAULT FALSE,
    failure_code VARCHAR(100) NULL,
    failure_description TEXT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    INDEX (order_id),
    INDEX (provider_order_id),
    INDEX (provider_payment_id),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 006_create_payment_events.sql

CREATE TABLE IF NOT EXISTS payment_events (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    provider VARCHAR(50) NOT NULL,
    provider_event_id VARCHAR(100) UNIQUE NULL,
    event_type VARCHAR(100) NOT NULL,
    provider_order_id VARCHAR(100) NULL,
    provider_payment_id VARCHAR(100) NULL,
    payload_json JSON NOT NULL,
    signature_verified BOOLEAN DEFAULT FALSE,
    processed BOOLEAN DEFAULT FALSE,
    processing_error TEXT NULL,
    created_at DATETIME NOT NULL,
    processed_at DATETIME NULL,
    INDEX (provider_event_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 007_create_contact_inquiries.sql

CREATE TABLE IF NOT EXISTS contact_inquiries (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id VARCHAR(36) UNIQUE NOT NULL,
    reference_number VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(30) NULL,
    company VARCHAR(190) NULL,
    city VARCHAR(100) NULL,
    state VARCHAR(100) NULL,
    country VARCHAR(100) NULL DEFAULT 'India',
    intent VARCHAR(100) NULL,
    service VARCHAR(100) NULL,
    subject VARCHAR(200) NULL,
    message TEXT NULL,
    source_page VARCHAR(255) NULL,
    product_slug VARCHAR(100) NULL,
    enquiry_type VARCHAR(100) NULL,
    configuration_json JSON NULL,
    status ENUM('NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED') NOT NULL DEFAULT 'NEW',
    email_status ENUM('PENDING', 'SENT', 'FAILED') NOT NULL DEFAULT 'PENDING',
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    INDEX (reference_number),
    INDEX (email),
    INDEX (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 008_create_email_queue.sql

CREATE TABLE IF NOT EXISTS email_queue (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    template VARCHAR(100) NOT NULL,
    recipient VARCHAR(190) NOT NULL,
    reply_to VARCHAR(190) NULL,
    subject VARCHAR(255) NOT NULL,
    payload_json JSON NOT NULL,
    status ENUM('PENDING', 'PROCESSING', 'SENT', 'FAILED') NOT NULL DEFAULT 'PENDING',
    attempts INT UNSIGNED NOT NULL DEFAULT 0,
    last_error TEXT NULL,
    scheduled_at DATETIME NOT NULL,
    sent_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    INDEX (status),
    INDEX (scheduled_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 009_seed_products.sql

INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, created_at, updated_at) 
VALUES 
('hrms-package', 'Flexible HRMS Platform', 'HRMS', 'A configurable human resource management platform for employee records, attendance, leave, tasks, reporting and workforce operations.', 'CUSTOM', 'INR', NULL, NULL, NULL, TRUE, NOW(), NOW()),
('hrms-digital-gatepass', 'HRMS + Digital Gate Pass', 'HRMS', 'Comprehensive HRMS combined with digital gate pass system for unified workforce and visitor tracking.', 'FIXED', 'INR', 1500000, NULL, NULL, TRUE, NOW(), NOW()),
('complete-digital-package', 'HRMS + Gate Pass + Custom Web & App', 'Complete', 'Complete digital transformation including HRMS, gate pass, custom website, and mobile application.', 'FIXED', 'INR', 2000000, NULL, NULL, TRUE, NOW(), NOW())
ON DUPLICATE KEY UPDATE pricing_type=VALUES(pricing_type), price_amount_paise=VALUES(price_amount_paise), minimum_amount_paise=VALUES(minimum_amount_paise), maximum_amount_paise=VALUES(maximum_amount_paise), updated_at = NOW();

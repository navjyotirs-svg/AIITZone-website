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
('hrms-digital-gatepass', 'HRMS + Digital Gate Pass', 'HRMS', 'Comprehensive HRMS combined with digital gate pass system for unified workforce and visitor tracking.', 'RANGE', 'INR', NULL, 1200000, 1600000, TRUE, NOW(), NOW()),
('complete-digital-package', 'HRMS + Gate Pass + Custom Web & App', 'Complete', 'Complete digital transformation including HRMS, gate pass, custom website, and mobile application.', 'RANGE', 'INR', NULL, 2800000, 3200000, TRUE, NOW(), NOW())
ON DUPLICATE KEY UPDATE updated_at = NOW();
-- 010_update_direct_purchase_prices.sql

-- HRMS + Digital Gate Pass -> FIXED
UPDATE products 
SET 
  pricing_type = 'FIXED', 
  price_amount_paise = 1500000, 
  minimum_amount_paise = NULL, 
  maximum_amount_paise = NULL,
  updated_at = NOW()
WHERE slug = 'hrms-digital-gatepass';

-- HRMS + Gate Pass + Custom Web & App -> FIXED
UPDATE products 
SET 
  pricing_type = 'FIXED', 
  price_amount_paise = 2000000, 
  minimum_amount_paise = NULL, 
  maximum_amount_paise = NULL,
  updated_at = NOW()
WHERE slug = 'complete-digital-package';

-- Base HRMS -> CUSTOM
UPDATE products 
SET 
  pricing_type = 'CUSTOM', 
  price_amount_paise = NULL, 
  minimum_amount_paise = NULL, 
  maximum_amount_paise = NULL,
  updated_at = NOW()
WHERE slug = 'hrms-package';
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
-- 016_seed_digital_assets.sql

-- Seed digital assets for plan-aware fulfilment
-- File paths are GoDaddy-compatible private storage outside public_html
-- Placeholder files will be created by deployment script; physical ZIP existence checked at runtime

INSERT INTO digital_assets (public_id, product_id, asset_key, asset_name, asset_type, file_path, version, is_active, created_at, updated_at)
VALUES
(UUID(), (SELECT id FROM products WHERE slug='hrms-package' LIMIT 1), 'HRMS_PACKAGE', 'HRMS - Workforce Management Platform', 'ZIP', '/private_downloads/products/hrms/hrms-package-v1.zip', '1.0', TRUE, NOW(), NOW()),
(UUID(), (SELECT id FROM products WHERE slug='hrms-digital-gatepass' LIMIT 1), 'GATEPASS_PACKAGE', 'Digital Gate Pass', 'ZIP', '/private_downloads/products/gatepass/gatepass-package-v1.zip', '1.0', TRUE, NOW(), NOW())
ON DUPLICATE KEY UPDATE updated_at = NOW();
-- 017_alias_product_complete_digital.sql

-- Ensure frontend slug alias exists for complete-digital-business-package
-- This allows checkout using BusinessPackage slug to resolve to canonical product

INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, created_at, updated_at)
SELECT 'complete-digital-business-package', name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, NOW(), NOW()
FROM products WHERE slug = 'complete-digital-package' LIMIT 1
ON DUPLICATE KEY UPDATE updated_at = NOW();
-- 018_create_customer_accounts.sql
-- Automatic profile layer linked to customers (post-payment creation)

CREATE TABLE IF NOT EXISTS customer_accounts (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id VARCHAR(36) UNIQUE NOT NULL,
    customer_id BIGINT UNSIGNED NOT NULL,
    email VARCHAR(190) NOT NULL,
    email_normalized VARCHAR(190) NOT NULL,
    status ENUM('ACTIVE','SUSPENDED','CLOSED') NOT NULL DEFAULT 'ACTIVE',
    email_verified_at DATETIME NULL,
    last_login_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    UNIQUE KEY uq_email_normalized (email_normalized),
    INDEX idx_customer_id (customer_id),
    INDEX idx_status (status),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 019_create_customer_sessions.sql
-- Secure customer sessions (HttpOnly Secure SameSite cookie)

CREATE TABLE IF NOT EXISTS customer_sessions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    customer_account_id BIGINT UNSIGNED NOT NULL,
    session_token_hash VARCHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    last_used_at DATETIME NULL,
    created_at DATETIME NOT NULL,
    revoked_at DATETIME NULL,
    ip_address VARCHAR(45) NULL,
    user_agent VARCHAR(500) NULL,
    UNIQUE KEY uq_token_hash (session_token_hash),
    INDEX idx_account_id (customer_account_id),
    INDEX idx_expires_at (expires_at),
    FOREIGN KEY (customer_account_id) REFERENCES customer_accounts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
-- 022_alter_order_deliverables_add_customer_account.sql
-- Link custom deliverables to customer account for portal visibility & IDOR protection

ALTER TABLE order_deliverables
    ADD COLUMN customer_account_id BIGINT UNSIGNED NULL AFTER order_id,
    ADD COLUMN version VARCHAR(20) NULL AFTER file_path;

-- Separate index/constraint for MySQL 5.7/8.0 compatibility (ignore if already exists on rerun)
CREATE INDEX idx_customer_account_id ON order_deliverables (customer_account_id);
ALTER TABLE order_deliverables ADD CONSTRAINT fk_deliverables_customer_account FOREIGN KEY (customer_account_id) REFERENCES customer_accounts(id) ON DELETE SET NULL;
-- 023_fix_complete_digital_canonical_and_sync_alias.sql
-- Fix ₹20,000 Complete Digital Package canonical slug mapping and ensure ₹15,000 regression safety
-- Canonical authoritative slug: complete-digital-package (FIXED 2000000 paise)
-- Frontend aliases: complete-digital, complete-digital-business-package → canonical

-- 1) Ensure canonical product exists and is correctly configured (FIXED, 2000000, INR, active)
INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, created_at, updated_at)
VALUES ('complete-digital-package', 'HRMS + Gate Pass + Custom Web & App', 'Complete', 'Complete digital transformation including HRMS, gate pass, custom website, and mobile application.', 'FIXED', 'INR', 2000000, NULL, NULL, TRUE, NOW(), NOW())
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  category = VALUES(category),
  pricing_type = 'FIXED',
  currency = 'INR',
  price_amount_paise = 2000000,
  minimum_amount_paise = NULL,
  maximum_amount_paise = NULL,
  is_active = TRUE,
  updated_at = NOW();

-- 2) Ensure alias product complete-digital-business-package stays synced to canonical (for frontend slug support)
INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, created_at, updated_at)
SELECT 'complete-digital-business-package', name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, NOW(), NOW()
FROM products WHERE slug = 'complete-digital-package' LIMIT 1
ON DUPLICATE KEY UPDATE
  name = (SELECT name FROM (SELECT name FROM products WHERE slug='complete-digital-package' LIMIT 1) t),
  category = (SELECT category FROM (SELECT category FROM products WHERE slug='complete-digital-package' LIMIT 1) t2),
  pricing_type = 'FIXED',
  currency = 'INR',
  price_amount_paise = 2000000,
  minimum_amount_paise = NULL,
  maximum_amount_paise = NULL,
  is_active = TRUE,
  updated_at = NOW();

-- Fallback update if alias existed via earlier 017 with stale price: force sync
UPDATE products alias
JOIN products canonical ON canonical.slug = 'complete-digital-package'
SET alias.name = canonical.name,
    alias.category = canonical.category,
    alias.description = canonical.description,
    alias.pricing_type = canonical.pricing_type,
    alias.currency = canonical.currency,
    alias.price_amount_paise = canonical.price_amount_paise,
    alias.minimum_amount_paise = canonical.minimum_amount_paise,
    alias.maximum_amount_paise = canonical.maximum_amount_paise,
    alias.is_active = canonical.is_active,
    alias.updated_at = NOW()
WHERE alias.slug = 'complete-digital-business-package';

-- 3) Deactivate any stray legacy/dup slugs that could conflict (do NOT delete to preserve order_items FK)
UPDATE products SET is_active = FALSE, updated_at = NOW() WHERE slug IN ('complete-digital', 'hrms-gatepass', 'complete-package', 'hrms-gatepass-custom-web-app') AND slug != 'complete-digital-package' AND slug != 'complete-digital-business-package';

-- 4) Regression safety: ensure ₹15,000 product remains FIXED 1500000 active
INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, created_at, updated_at)
VALUES ('hrms-digital-gatepass', 'HRMS + Digital Gate Pass', 'HRMS', 'Comprehensive HRMS combined with digital gate pass system for unified workforce and visitor tracking.', 'FIXED', 'INR', 1500000, NULL, NULL, TRUE, NOW(), NOW())
ON DUPLICATE KEY UPDATE
  pricing_type = 'FIXED',
  currency = 'INR',
  price_amount_paise = 1500000,
  minimum_amount_paise = NULL,
  maximum_amount_paise = NULL,
  is_active = TRUE,
  updated_at = NOW();

-- 5) Ensure base HRMS remains CUSTOM (no direct payment)
UPDATE products SET pricing_type='CUSTOM', price_amount_paise=NULL, minimum_amount_paise=NULL, maximum_amount_paise=NULL, is_active=TRUE, updated_at=NOW() WHERE slug='hrms-package';
CREATE TABLE IF NOT EXISTS `invoices` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `public_id` VARCHAR(36) UNIQUE NOT NULL,
  `invoice_number` VARCHAR(100) UNIQUE NOT NULL,
  `order_id` BIGINT UNSIGNED NOT NULL,
  `customer_account_id` BIGINT UNSIGNED NOT NULL,
  `invoice_status` ENUM('ISSUED', 'VOID', 'REFUNDED') NOT NULL DEFAULT 'ISSUED',
  `currency` VARCHAR(10) NOT NULL DEFAULT 'INR',
  `subtotal_paise` BIGINT NOT NULL,
  `tax_paise` BIGINT NOT NULL DEFAULT 0,
  `total_paise` BIGINT NOT NULL,
  `issued_at` DATETIME NOT NULL,
  `pdf_path` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME NOT NULL,
  FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`customer_account_id`) REFERENCES `customer_accounts`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 025_create_order_onboarding.sql
CREATE TABLE IF NOT EXISTS order_onboarding (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id VARCHAR(36) UNIQUE NOT NULL,
    customer_account_id BIGINT UNSIGNED NOT NULL,
    order_id BIGINT UNSIGNED NOT NULL,
    status ENUM('PAYMENT_CONFIRMED','TEAM_CONTACT_PENDING','TEAM_CONTACTED','REQUIREMENT_REVIEW','SETUP_IN_PROGRESS','DEPLOYMENT_IN_PROGRESS','READY_FOR_REVIEW','LIVE','ON_HOLD') NOT NULL DEFAULT 'PAYMENT_CONFIRMED',
    team_contact_due_at DATETIME NOT NULL,
    team_contacted_at DATETIME NULL,
    requirements_received_at DATETIME NULL,
    setup_started_at DATETIME NULL,
    deployment_started_at DATETIME NULL,
    go_live_at DATETIME NULL,
    estimated_go_live_at DATETIME NULL,
    estimated_go_live_window VARCHAR(100) NULL,
    notes TEXT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    UNIQUE KEY uniq_order (order_id),
    INDEX idx_customer (customer_account_id),
    INDEX idx_status (status),
    INDEX idx_due (team_contact_due_at),
    FOREIGN KEY (customer_account_id) REFERENCES customer_accounts(id) ON DELETE RESTRICT,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS order_onboarding_events (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    onboarding_id BIGINT UNSIGNED NOT NULL,
    status VARCHAR(50) NOT NULL,
    note_public VARCHAR(500) NULL,
    created_at DATETIME NOT NULL,
    INDEX idx_onboarding (onboarding_id),
    FOREIGN KEY (onboarding_id) REFERENCES order_onboarding(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- 026_add_digital_growth_starter_packages.sql — Service starter products with fixed pricing
-- SEO ₹9,999/mo (999900 paise), Digital Marketing ₹14,999/mo (1499900), Branding ₹12,999 one-time (1299900)
-- Reuses existing secure payment architecture; authoritative MySQL price

-- Add billing_type if not exists (MONTHLY / ONE_TIME)
-- MariaDB supports ADD COLUMN IF NOT EXISTS from 10.0+
ALTER TABLE products ADD COLUMN IF NOT EXISTS billing_type VARCHAR(20) NULL COMMENT 'ONE_TIME or MONTHLY service billing' AFTER is_active;
ALTER TABLE products ADD COLUMN IF NOT EXISTS service_type VARCHAR(20) NULL COMMENT 'SERVICE or SOFTWARE' AFTER billing_type;

-- Upsert starter products (canonical product slugs per spec)
INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, billing_type, service_type, created_at, updated_at)
VALUES
('seo-optimization-starter', 'SEO Optimization Starter', 'SERVICE', 'SEO Starter Package: comprehensive site audit, keyword research, on-page optimization, and monthly progress reporting. 1 Month management service.', 'FIXED', 'INR', 499900, NULL, NULL, TRUE, 'MONTHLY', 'SERVICE', NOW(), NOW()),
('digital-marketing-starter', 'Digital Marketing Starter', 'SERVICE', 'Digital Growth Starter: campaign strategy, Google/Meta campaign setup, audience targeting, lead generation & remarketing setup, performance optimization + monthly report. 1 Month management service. Ad/media spend billed separately.', 'FIXED', 'INR', 699900, NULL, NULL, TRUE, 'MONTHLY', 'SERVICE', NOW(), NOW()),
('branding-digital-presence-starter', 'Branding & Online Presence Starter', 'SERVICE', 'Comprehensive Branding: brand strategy, logo & visual identity design, typography & color palette, brand guidelines, and social media starter kit. One-time setup.', 'FIXED', 'INR', 899900, NULL, NULL, TRUE, 'ONE_TIME', 'SERVICE', NOW(), NOW())
ON DUPLICATE KEY UPDATE
  name=VALUES(name),
  category=VALUES(category),
  description=VALUES(description),
  pricing_type=VALUES(pricing_type),
  price_amount_paise=VALUES(price_amount_paise),
  is_active=VALUES(is_active),
  billing_type=VALUES(billing_type),
  service_type=VALUES(service_type),
  updated_at=NOW();

-- Also normalize alias slugs if legacy digital-marketing / seo-optimization were ever inserted as products elsewhere (keep starter as canonical)
-- No delete; just ensure is_active true for canonicals above

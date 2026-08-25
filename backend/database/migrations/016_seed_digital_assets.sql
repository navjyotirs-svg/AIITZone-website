-- 016_seed_digital_assets.sql

-- Seed digital assets for plan-aware fulfilment
-- File paths are GoDaddy-compatible private storage outside public_html
-- Placeholder files will be created by deployment script; physical ZIP existence checked at runtime

INSERT INTO digital_assets (public_id, product_id, asset_key, asset_name, asset_type, file_path, version, is_active, created_at, updated_at)
VALUES
(UUID(), (SELECT id FROM products WHERE slug='hrms-package' LIMIT 1), 'HRMS_PACKAGE', 'HRMS - Workforce Management Platform', 'ZIP', '/private_downloads/products/hrms/hrms-package-v1.zip', '1.0', TRUE, NOW(), NOW()),
(UUID(), (SELECT id FROM products WHERE slug='hrms-digital-gatepass' LIMIT 1), 'GATEPASS_PACKAGE', 'Digital Gate Pass', 'ZIP', '/private_downloads/products/gatepass/gatepass-package-v1.zip', '1.0', TRUE, NOW(), NOW())
ON DUPLICATE KEY UPDATE updated_at = NOW();

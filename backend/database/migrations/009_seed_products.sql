-- 009_seed_products.sql

INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, created_at, updated_at) 
VALUES 
('hrms-package', 'Flexible HRMS Platform', 'HRMS', 'A configurable human resource management platform for employee records, attendance, leave, tasks, reporting and workforce operations.', 'CUSTOM', 'INR', NULL, NULL, NULL, TRUE, NOW(), NOW()),
('hrms-digital-gatepass', 'HRMS + Digital Gate Pass', 'HRMS', 'Comprehensive HRMS combined with digital gate pass system for unified workforce and visitor tracking.', 'RANGE', 'INR', NULL, 1200000, 1600000, TRUE, NOW(), NOW()),
('complete-digital-package', 'HRMS + Gate Pass + Custom Web & App', 'Complete', 'Complete digital transformation including HRMS, gate pass, custom website, and mobile application.', 'RANGE', 'INR', NULL, 2800000, 3200000, TRUE, NOW(), NOW())
ON DUPLICATE KEY UPDATE updated_at = NOW();

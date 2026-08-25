-- 017_alias_product_complete_digital.sql

-- Ensure frontend slug alias exists for complete-digital-business-package
-- This allows checkout using BusinessPackage slug to resolve to canonical product

INSERT INTO products (slug, name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, created_at, updated_at)
SELECT 'complete-digital-business-package', name, category, description, pricing_type, currency, price_amount_paise, minimum_amount_paise, maximum_amount_paise, is_active, NOW(), NOW()
FROM products WHERE slug = 'complete-digital-package' LIMIT 1
ON DUPLICATE KEY UPDATE updated_at = NOW();

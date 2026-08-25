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

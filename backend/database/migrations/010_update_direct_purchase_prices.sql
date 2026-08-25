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

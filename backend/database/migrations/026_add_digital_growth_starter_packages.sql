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

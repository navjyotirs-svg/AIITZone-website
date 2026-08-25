-- 022_alter_order_deliverables_add_customer_account.sql
-- Link custom deliverables to customer account for portal visibility & IDOR protection

ALTER TABLE order_deliverables
    ADD COLUMN customer_account_id BIGINT UNSIGNED NULL AFTER order_id,
    ADD COLUMN version VARCHAR(20) NULL AFTER file_path;

-- Separate index/constraint for MySQL 5.7/8.0 compatibility (ignore if already exists on rerun)
CREATE INDEX idx_customer_account_id ON order_deliverables (customer_account_id);
ALTER TABLE order_deliverables ADD CONSTRAINT fk_deliverables_customer_account FOREIGN KEY (customer_account_id) REFERENCES customer_accounts(id) ON DELETE SET NULL;

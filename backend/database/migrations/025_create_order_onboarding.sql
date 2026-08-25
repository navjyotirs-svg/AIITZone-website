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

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

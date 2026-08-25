<?php
// backend/api/lib/OrderPaidService.php — single idempotent fulfillment for PAID orders
namespace Ngspl\Api;

use PDO;

class OrderPaidService
{
    /**
     * Idempotently process a PAID order: create/link account, grant entitlements, link deliverables, queue emails.
     * Returns account array.
     * Must be called within or without transaction (it will not start its own if already in transaction).
     */
    public static function processPaidOrder(PDO $db, int $orderId): array
    {
        $inTxn = $db->inTransaction();
        $started = false;
        if (!$inTxn) {
            $db->beginTransaction();
            $started = true;
        }
        try {
            $account = CustomerAccountService::createOrLinkFromPaidOrder($db, $orderId);
            CustomerEntitlementService::grantForPaidOrder($db, (int)$account['id'], $orderId);

            // Ensure order is PAID (if called from reconcile before mark)
            $stmt = $db->prepare("SELECT status, order_number, total_paise, customer_id FROM orders WHERE id = ? LIMIT 1 FOR UPDATE");
            $stmt->execute([$orderId]);
            $order = $stmt->fetch();
            if ($order && $order['status'] !== 'PAID') {
                $upd = $db->prepare("UPDATE orders SET status='PAID', updated_at=NOW() WHERE id=?");
                $upd->execute([$orderId]);
            }

            // Create invoice automatically when marked PAID
            InvoiceService::createInvoiceForPaidOrder($db, $orderId, (int)$account['id']);

            // Post-purchase onboarding: create tracker record (idempotent)
            \Ngspl\Api\OrderOnboardingService::ensureForOrder($db, (int)$account['id'], $orderId);

            // Prepare emails if not already queued for this order (idempotent check via email_queue payload)
            // We queue each time but UNIQUE not enforced; rely on idempotent entitlements to avoid duplicate sends on webhook race?
            // To avoid duplicate emails on retry, check if email_queue already has purchase_access for this order recently
            $chk = $db->prepare("SELECT COUNT(*) FROM email_queue WHERE template='purchase_access' AND payload_json LIKE ? AND created_at >= DATE_SUB(NOW(), INTERVAL 10 MINUTE)");
            $like = '%"order_number":"'.$order['order_number'].'"%';
            $chk->execute([$like]);
            $alreadyQueued = ((int)$chk->fetchColumn()) > 0;

            if (!$alreadyQueued) {
                $stmtItem = $db->prepare("SELECT product_slug_snapshot FROM order_items WHERE order_id=? LIMIT 1");
                $stmtItem->execute([$orderId]);
                $slug = $stmtItem->fetchColumn() ?: '';
                $frontend = $_ENV['FRONTEND_URL'] ?? $_ENV['NEXT_PUBLIC_SITE_URL'] ?? 'https://aiitzone.com';
                // Create magic link for email
                $rawMagic = MagicLinkService::create($db, (int)$account['id'], 'PURCHASE_ACCESS');
                $magicUrl = rtrim($frontend, '/') . '/api/auth/magic-login.php?token=' . urlencode($rawMagic);
                if (!empty($_ENV['API_BASE_URL'])) $magicUrl = rtrim($_ENV['API_BASE_URL'],'/') . '/auth/magic-login.php?token=' . urlencode($rawMagic);
                $myProductsUrl = rtrim($frontend,'/') . '/my-products';

                $cstmt = $db->prepare("SELECT name, email FROM customers WHERE id=? LIMIT 1");
                $cstmt->execute([$order['customer_id']]);
                $cust = $cstmt->fetch();

                // Onboarding info for emails (team contact due + window)
                $onboarding = \Ngspl\Api\OrderOnboardingService::getForOrder($db, $orderId);
                $contactDue = $onboarding['team_contact_due_at'] ?? date('Y-m-d H:i:s', strtotime('+4 hours'));
                $contactDueFormatted = date('d M Y • g:i A', strtotime($contactDue)) . ' IST';
                $window = $onboarding['estimated_go_live_window'] ?? '24–48 hours after required inputs';

                $payload = json_encode([
                    'order_number'=>$order['order_number'],
                    'amount'=>(int)$order['total_paise'],
                    'name'=>$cust['name'] ?? $account['email'],
                    'product_slug'=>$slug,
                    'magic_url'=>$magicUrl,
                    'my_products_url'=>$myProductsUrl,
                    'what_happens_next'=>"WHAT HAPPENS NEXT?\n1. Our business team will connect with you within 4 hours (by $contactDueFormatted).\n2. We will confirm your requirements and configuration.\n3. Your standard software setup will be prepared for deployment.\n4. Target go-live is $window, subject to receiving required details.",
                    'business_team_contact_due'=>$contactDueFormatted,
                    'target_go_live'=>$window,
                    'onboarding_note'=>'Your implementation representative will guide you through the secure access process. Please do not share passwords via email.',
                ]);
                $eq = $db->prepare("INSERT INTO email_queue (template, recipient, subject, payload_json, scheduled_at, created_at) VALUES (?, ?, ?, ?, NOW(), NOW())");
                $eq->execute(['purchase_access', $account['email'], "Your NGSPL Purchase Is Confirmed — Access Your Products", $payload]);
                $eq->execute(['magic_link', $account['email'], "Access Your NGSPL Purchase — Secure Link", json_encode(['magic_url'=>$magicUrl,'expires_in_minutes'=>MagicLinkService::EXPIRY_MINUTES])]);

                $isComplete = in_array($slug, ['complete-digital-package','complete-digital-business-package','complete-digital'], true);
                $adminEmail = $_ENV['ADMIN_NOTIFICATION_EMAIL'] ?? 'future.navjyoti@gmail.com';
                $adminExtra = $isComplete ? ' — CUSTOM WEBSITE PROJECT REQUIRED + CUSTOM APPLICATION PROJECT REQUIRED' : '';
                $adminPayload = json_encode([
                    'order_number'=>$order['order_number'],
                    'amount'=>(int)$order['total_paise'],
                    'customer'=>$cust['name'] ?? $account['email'],
                    'email'=>$account['email'],
                    'product_slug'=>$slug,
                    'requires_custom_delivery'=>$isComplete,
                    'onboarding_status'=>$onboarding['status'] ?? 'PAYMENT_CONFIRMED',
                    'contact_due'=>$contactDueFormatted,
                    'target_deployment_window'=>$window,
                    'onboarding_note'=>'NEW CUSTOMER ONBOARDING REQUIRED — contact within 4 hours',
                ]);
                $eq->execute(['payment_success_admin', $adminEmail, "Payment Received — {$order['order_number']}{$adminExtra}", $adminPayload]);
            }

            if ($started) $db->commit();
            return $account;
        } catch (\Exception $e) {
            if ($started && $db->inTransaction()) $db->rollBack();
            throw $e;
        }
    }
}

<?php
// GET /api/customer/orders.php — own orders only
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\CustomerSessionService;

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

try {
    header('Cache-Control: no-store, no-cache, must-revalidate, private');
    header('Pragma: no-cache');
    $db = Database::getConnection();
    $account = CustomerSessionService::getAuthenticatedAccount($db);
    if (!$account) {
        Response::error('UNAUTHENTICATED', 'Not authenticated.', 401);
    }

    // Orders via customer_entitlements or via customer_id join
    $stmt = $db->prepare("
        SELECT DISTINCT o.public_id, o.order_number, o.total_paise, o.status, o.created_at, 
               oi.product_slug_snapshot as slug, oi.product_name_snapshot as name,
               i.public_id as invoice_public_id, i.invoice_number
        FROM orders o
        JOIN customers c ON c.id = o.customer_id
        JOIN customer_accounts ca ON ca.customer_id = c.id
        LEFT JOIN order_items oi ON oi.order_id = o.id
        LEFT JOIN invoices i ON i.order_id = o.id
        WHERE ca.id = ?
        ORDER BY o.created_at DESC
    ");
    $stmt->execute([$account['id']]);
    $orders = $stmt->fetchAll();

    // Format safe response
    $safe = array_map(function($o){
        $res = [
            'public_id' => $o['public_id'],
            'order_number' => $o['order_number'],
            'amount_paise' => (int)$o['total_paise'],
            'status' => $o['status'],
            'created_at' => $o['created_at'],
            'product' => ['slug'=>$o['slug'], 'name'=>$o['name']],
        ];
        
        if (!empty($o['invoice_public_id'])) {
            $res['invoice'] = [
                'available' => true,
                'public_id' => $o['invoice_public_id'],
                'invoice_number' => $o['invoice_number']
            ];
        } else {
            $res['invoice'] = ['available' => false];
        }
        
        return $res;
    }, $orders);

    Response::success(['orders' => $safe]);
} catch (\Exception $e) {
    throw $e;
}

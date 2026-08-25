<?php
// GET /api/customer/me.php — returns authenticated customer safe info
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
        // Spec: logged-out returns success true authenticated false (not 401) for header UX
        Response::success([
            'authenticated' => false,
            'customer' => null,
        ]);
    }

    // Fetch customer profile (name/phone/company)
    $stmt = $db->prepare("SELECT name, phone, company FROM customers WHERE id = ? LIMIT 1");
    $stmt->execute([$account['customer_id']]);
    $cust = $stmt->fetch() ?: ['name'=>null,'phone'=>null,'company'=>null];

    Response::success([
        'authenticated' => true,
        'customer' => [
            'public_id' => $account['public_id'],
            'email' => $account['email'],
            'name' => $cust['name'],
            'phone' => $cust['phone'],
            'company' => $cust['company'],
            'email_verified' => $account['email_verified_at'] ? true : false,
            'created_at' => $account['created_at'],
        ]
    ]);
} catch (\Exception $e) {
    throw $e;
}

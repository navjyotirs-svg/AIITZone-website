<?php
// GET /api/customer/invoice.php?invoice=PUBLIC_ID
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\CustomerSessionService;
use Ngspl\Api\InvoiceService;

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed.', 405);
}

$publicId = $_GET['invoice'] ?? '';
if (empty($publicId)) {
    Response::error('BAD_REQUEST', 'Missing invoice ID.', 400);
}

try {
    $db = Database::getConnection();
    
    // Authenticate
    $account = CustomerSessionService::getAuthenticatedAccount($db);
    if (!$account) {
        // Redirect to login if unauthenticated or return 401
        Response::error('UNAUTHENTICATED', 'Not authenticated.', 401);
    }

    // Load invoice and verify ownership
    $invoice = InvoiceService::getInvoiceForCustomer($db, $publicId, (int)$account['id']);
    if (!$invoice) {
        Response::error('NOT_FOUND', 'Invoice not found or access denied.', 404);
    }

    // Load customer details for invoice rendering
    $stmt = $db->prepare("SELECT name, email FROM customers WHERE id = ? LIMIT 1");
    $stmt->execute([$account['customer_id']]);
    $customerData = $stmt->fetch() ?: ['name' => $account['email'], 'email' => $account['email']];

    // Stream PDF
    InvoiceService::streamInvoice($db, $invoice, $customerData);
    exit;

} catch (\Exception $e) {
    error_log("Invoice generation error: " . $e->getMessage());
    Response::error('SERVER_ERROR', 'Could not generate invoice.', 500);
}

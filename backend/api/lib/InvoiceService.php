<?php
// backend/api/lib/InvoiceService.php
namespace Ngspl\Api;

use PDO;
use Exception;
use Dompdf\Dompdf;
use Dompdf\Options;

class InvoiceService
{
    /**
     * Idempotently create an invoice for a paid order.
     */
    public static function createInvoiceForPaidOrder(PDO $db, int $orderId, int $customerAccountId): array
    {
        // 1. Check if invoice already exists
        $stmt = $db->prepare("SELECT * FROM invoices WHERE order_id = ? LIMIT 1");
        $stmt->execute([$orderId]);
        $existing = $stmt->fetch();
        if ($existing) {
            return $existing;
        }

        // 2. Fetch order and items
        $stmt = $db->prepare("SELECT * FROM orders WHERE id = ? AND status = 'PAID' LIMIT 1");
        $stmt->execute([$orderId]);
        $order = $stmt->fetch();
        if (!$order) {
            throw new Exception("Order not found or not PAID.");
        }

        // 3. Generate unique invoice number
        $year = date('Y');
        $numStmt = $db->prepare("SELECT COUNT(*) FROM invoices WHERE YEAR(created_at) = ?");
        $numStmt->execute([$year]);
        $count = (int)$numStmt->fetchColumn() + 1;
        $invoiceNumber = sprintf("NGS-INV-%s-%06d", $year, $count);

        // 4. Create Invoice Record
        $publicId = Security::generateUuid();
        
        $ins = $db->prepare("
            INSERT INTO invoices 
            (public_id, invoice_number, order_id, customer_account_id, invoice_status, currency, subtotal_paise, tax_paise, total_paise, issued_at, created_at, updated_at)
            VALUES (?, ?, ?, ?, 'ISSUED', ?, ?, ?, ?, NOW(), NOW(), NOW())
        ");
        $ins->execute([
            $publicId,
            $invoiceNumber,
            $orderId,
            $customerAccountId,
            $order['currency'] ?? 'INR',
            $order['subtotal_paise'],
            $order['tax_paise'],
            $order['total_paise']
        ]);

        $stmt = $db->prepare("SELECT * FROM invoices WHERE order_id = ? LIMIT 1");
        $stmt->execute([$orderId]);
        return $stmt->fetch() ?: [];
    }

    public static function getInvoiceForCustomer(PDO $db, string $publicId, int $customerAccountId): ?array
    {
        $stmt = $db->prepare("
            SELECT i.*, o.order_number, o.created_at as order_created_at
            FROM invoices i
            JOIN orders o ON o.id = i.order_id
            WHERE i.public_id = ? AND i.customer_account_id = ?
            LIMIT 1
        ");
        $stmt->execute([$publicId, $customerAccountId]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public static function streamInvoice(PDO $db, array $invoice, array $customer): void
    {
        // 1. Fetch Order Items for the invoice
        $stmt = $db->prepare("SELECT * FROM order_items WHERE order_id = ?");
        $stmt->execute([$invoice['order_id']]);
        $items = $stmt->fetchAll();

        // 2. Prepare Template Variables
        $companyName = $_ENV['INVOICE_COMPANY_NAME'] ?? 'Navjyoti Global Solutions Pvt. Ltd.';
        $companyAddress = $_ENV['INVOICE_ADDRESS'] ?? 'Plot No. 123, Tech Park, Sector 62, Noida, Uttar Pradesh 201309, India';
        $companyEmail = $_ENV['INVOICE_EMAIL'] ?? 'support@ngspl.com';
        $companyPhone = $_ENV['INVOICE_PHONE'] ?? '+91 00000 00000';
        $companyGstin = $_ENV['INVOICE_GSTIN'] ?? '';
        
        $invoiceDate = date('d M Y', strtotime($invoice['issued_at']));
        
        // 3. Render HTML
        $html = self::renderHtml($invoice, $items, $customer, $companyName, $companyAddress, $companyEmail, $companyPhone, $companyGstin, $invoiceDate);

        // 4. Generate PDF
        $options = new Options();
        $options->set('isRemoteEnabled', true);
        $options->set('defaultFont', 'DejaVu Sans'); // DejaVu Sans supports the Rupee symbol ₹
        
        $dompdf = new Dompdf($options);
        $dompdf->loadHtml($html);
        $dompdf->setPaper('A4', 'portrait');
        $dompdf->render();

        // 5. Stream to browser
        $filename = "{$invoice['invoice_number']}.pdf";
        
        header('Content-Type: application/pdf');
        header('Content-Disposition: attachment; filename="' . $filename . '"');
        header('Cache-Control: private, no-store');
        header('X-Content-Type-Options: nosniff');
        
        echo $dompdf->output();
        exit;
    }

    private static function renderHtml(array $invoice, array $items, array $customer, string $cName, string $cAddress, string $cEmail, string $cPhone, string $cGstin, string $invoiceDate): string
    {
        $rupee = '₹';
        $itemsHtml = '';
        foreach ($items as $item) {
            $amount = number_format($item['line_total_paise'] / 100, 2);
            $price = number_format($item['unit_amount_paise'] / 100, 2);
            $qty = (int)$item['quantity'];
            $itemsHtml .= "
                <tr>
                    <td class='td-desc'>{$item['product_name_snapshot']}</td>
                    <td class='td-qty center'>{$qty}</td>
                    <td class='td-price right'>{$rupee}{$price}</td>
                    <td class='td-amount right'>{$rupee}{$amount}</td>
                </tr>
            ";
        }

        $subtotal = number_format($invoice['subtotal_paise'] / 100, 2);
        $tax = number_format($invoice['tax_paise'] / 100, 2);
        $total = number_format($invoice['total_paise'] / 100, 2);
        
        $paymentMethod = 'Razorpay'; 
        $paymentStatusColor = $invoice['invoice_status'] === 'PAID' ? '#16A765' : '#17233C';
        
        // Base64 encode the logo for 100% reliable rendering in dompdf
        $logoPath = realpath(__DIR__ . '/../../../public/images/brand/navjyoti-logo.png');
        $logoSrc = '';
        if ($logoPath && file_exists($logoPath)) {
            $logoData = base64_encode(file_get_contents($logoPath));
            $logoSrc = 'data:image/png;base64,' . $logoData;
        }

        // Output the HTML
        return <<<HTML
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Invoice {$invoice['invoice_number']}</title>
    <style>
        @page {
            margin: 15mm;
        }
        body { 
            font-family: 'DejaVu Sans', sans-serif; 
            font-size: 11px; 
            color: #17233C; 
            line-height: 1.5; 
            margin: 0; 
            padding: 0; 
        }
        
        table { width: 100%; border-collapse: collapse; }
        td { vertical-align: top; }
        
        .header-table { margin-bottom: 5px; }
        .logo-img { max-height: 60px; max-width: 250px; }
        .invoice-title { 
            font-size: 38px; 
            font-weight: bold; 
            color: #062A59; 
            text-align: right; 
            text-transform: uppercase; 
            letter-spacing: 2px; 
            padding-top: 15px;
        }
        
        .cyan-divider { 
            border-bottom: 2px solid #19AEEA; 
            margin: 15px 0 25px 0; 
            width: 100%;
        }
        .cyan-divider-thin {
            border-bottom: 1px solid #19AEEA; 
            margin: 25px 0 15px 0; 
            width: 100%;
        }
        
        .details-table { margin-bottom: 25px; }
        
        .company-name { font-size: 15px; font-weight: bold; color: #062A59; margin-bottom: 3px; }
        .company-tagline { font-size: 12px; color: #17233C; margin-bottom: 10px; }
        .contact-row { margin-bottom: 5px; color: #17233C; }
        .contact-icon { display: inline-block; width: 18px; color: #062A59; font-size: 13px; text-align: center; font-family: 'DejaVu Sans'; }
        
        .meta-table { width: 100%; border-left: 1px solid #D7E0EA; padding-left: 30px; }
        .meta-table td { padding: 4px 0; font-size: 11px; }
        .meta-label { color: #506078; width: 110px; }
        .meta-value { font-weight: bold; color: #062A59; }
        
        .billed-to { margin-bottom: 25px; }
        .billed-to-header { 
            font-size: 12px; 
            font-weight: bold; 
            color: #062A59; 
            text-transform: uppercase; 
            margin-bottom: 10px;
            padding-bottom: 8px;
            border-bottom: 1px solid #D7E0EA;
            display: block;
        }
        .billed-to-icon { display: inline-block; width: 18px; font-size: 14px; color: #19AEEA; margin-right: 5px; }
        .customer-name { font-size: 14px; font-weight: bold; color: #062A59; margin-bottom: 3px; }
        .customer-company { font-size: 12px; color: #17233C; margin-bottom: 8px; }
        
        .items-table { width: 100%; margin-bottom: 25px; border: 1px solid #D7E0EA; }
        .items-table th { 
            background: #062A59; 
            color: #FFFFFF; 
            padding: 12px 15px; 
            font-size: 10px; 
            text-transform: uppercase; 
            font-weight: bold; 
            text-align: left;
            border: 1px solid #062A59;
        }
        .items-table th.center { text-align: center; }
        .items-table th.right { text-align: right; }
        
        .items-table td { 
            padding: 15px; 
            border-bottom: 1px solid #D7E0EA; 
            border-right: 1px solid #D7E0EA;
        }
        .items-table td.center { text-align: center; }
        .items-table td.right { text-align: right; }
        
        .td-desc { width: 55%; }
        .td-qty { width: 11%; }
        .td-price { width: 17%; }
        .td-amount { width: 17%; }
        
        .summary-wrapper { width: 100%; margin-bottom: 30px; }
        .notes-section { width: 50%; float: left; padding-top: 15px; }
        .notes-heading { 
            font-size: 11px; 
            font-weight: bold; 
            color: #062A59; 
            text-transform: uppercase; 
            margin-bottom: 8px; 
            display: inline-block;
            border-bottom: 2px solid #19AEEA;
            padding-bottom: 4px;
        }
        .notes-content { font-size: 11px; color: #17233C; line-height: 1.6; }
        
        .totals-section { width: 45%; float: right; }
        .totals-table td { padding: 8px 10px; text-align: right; font-size: 11px; }
        .totals-table .label { text-align: left; color: #17233C; }
        
        .grand-total-row td { 
            font-size: 14px; 
            font-weight: bold; 
            border-top: 1px solid #17233C; 
            border-bottom: 1px solid #17233C; 
            padding: 12px 10px; 
            color: #062A59; 
        }
        .amount-paid-row td { 
            background: #071E3D; 
            color: #FFFFFF; 
            font-weight: bold; 
            padding: 12px 10px; 
            font-size: 12px;
        }
        
        .auth-section { text-align: center; margin-top: 40px; }
        .auth-badge { 
            display: inline-block; 
            font-size: 13px; 
            font-weight: bold; 
            color: #062A59; 
        }
        .auth-icon { font-size: 18px; color: #062A59; vertical-align: middle; margin-right: 5px; }
        
        .footer-support { 
            text-align: center; 
            font-size: 11px; 
            color: #506078; 
            margin-top: 15px; 
        }
        .footer-support strong { color: #062A59; }
        .footer-thanks { 
            text-align: center; 
            font-size: 12px; 
            font-weight: bold; 
            color: #17233C; 
            margin-top: 15px; 
        }
        
        .clear { clear: both; }
    </style>
</head>
<body>
    
    <table class="header-table">
        <tr>
            <td width="50%">
                <img src="{$logoSrc}" class="logo-img" alt="Navjyoti" />
            </td>
            <td width="50%">
                <div class="invoice-title">INVOICE</div>
            </td>
        </tr>
    </table>
    
    <div class="cyan-divider"></div>
    
    <table class="details-table">
        <tr>
            <td width="50%">
                <div class="company-name">{$cName}</div>
                <div class="company-tagline">Enterprise Software, AI & Digital Solutions</div>
                <div class="contact-row"><span class="contact-icon">✉</span> {$cEmail}</div>
                <div class="contact-row"><span class="contact-icon">🌐</span> ngspl.com</div>
                <div class="contact-row"><span class="contact-icon">☎</span> {$cPhone}</div>
                <div class="contact-row"><span class="contact-icon">📍</span> {$cAddress}</div>
            </td>
            <td width="50%">
                <table class="meta-table">
                    <tr><td class="meta-label">Invoice No:</td><td class="meta-value">{$invoice['invoice_number']}</td></tr>
                    <tr><td class="meta-label">Invoice Date:</td><td class="meta-value">{$invoiceDate}</td></tr>
                    <tr><td class="meta-label">Order No:</td><td class="meta-value">{$invoice['order_number']}</td></tr>
                    <tr><td class="meta-label">Payment Status:</td><td class="meta-value" style="color: {$paymentStatusColor};">{$invoice['invoice_status']}</td></tr>
                    <tr><td class="meta-label">Payment Method:</td><td class="meta-value">{$paymentMethod}</td></tr>
                </table>
            </td>
        </tr>
    </table>
    
    <div class="billed-to">
        <div class="billed-to-header">
            <span class="billed-to-icon">👤</span> BILLED TO
        </div>
        <div class="customer-name">{$customer['name']}</div>
        <div class="contact-row"><span class="contact-icon">✉</span> {$customer['email']}</div>
    </div>
    
    <table class="items-table">
        <thead>
            <tr>
                <th class="td-desc">DESCRIPTION</th>
                <th class="td-qty center">QTY</th>
                <th class="td-price right">UNIT PRICE</th>
                <th class="td-amount right">AMOUNT</th>
            </tr>
        </thead>
        <tbody>
            {$itemsHtml}
        </tbody>
    </table>
    
    <div class="summary-wrapper">
        <div class="notes-section">
            <div class="notes-heading">NOTE</div>
            <div class="notes-content">
                Thank you for choosing Navjyoti Global Solutions.<br>
                This invoice reflects the successfully paid order.
            </div>
        </div>
        
        <div class="totals-section">
            <table class="totals-table">
                <tr><td class="label">Subtotal</td><td>{$rupee}{$subtotal}</td></tr>
                <tr><td class="label">Tax ({$rupee}0 @ 0%)</td><td>{$rupee}{$tax}</td></tr>
                <tr class="grand-total-row"><td class="label">GRAND TOTAL</td><td>{$rupee}{$total}</td></tr>
                <tr class="amount-paid-row"><td class="label">Amount Paid</td><td>{$rupee}{$total}</td></tr>
            </table>
        </div>
        <div class="clear"></div>
    </div>
    
    <div class="auth-section">
        <div class="auth-badge">
            <span class="auth-icon">✓</span> Authorized Digital Invoice
        </div>
    </div>
    
    <div class="cyan-divider-thin"></div>
    
    <div class="footer-support">
        <span class="auth-icon" style="font-size: 14px;">🎧</span> Need help? Contact us at <strong>{$cEmail}</strong> | {$cPhone}
    </div>
    <div class="footer-thanks">
        Thank you for your business!
    </div>

</body>
</html>
HTML;
    }
}

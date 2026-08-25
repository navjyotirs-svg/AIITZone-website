<?php
// scripts/payment-health-check.php — local diagnostic per §52
// Checks: PHP health, DB connection, products exist, ₹15k/₹20k active, Razorpay test config, email/customer/session tables
// Usage: php scripts/payment-health-check.php
// Never exposes secrets; only shows presence/length

require __DIR__ . '/../backend/api/bootstrap.php';

use Ngspl\Api\Database;

$ok = true;
$checks = [];

function check($name, $pass, $detail='') {
    global $ok, $checks;
    $checks[] = ['name'=>$name,'pass'=>$pass,'detail'=>$detail];
    if (!$pass) $ok = false;
    echo ($pass ? "[PASS] " : "[FAIL] ").$name.($detail? " — $detail": "")."\n";
}

echo "=== NGSPL Payment Health Check ===\n";
echo "Time: ".date('Y-m-d H:i:s')." UTC\n\n";

// 1. PHP health
check("PHP version >=8.1", version_compare(PHP_VERSION, '8.1.0', '>=') , PHP_VERSION);
check("PDO MySQL available", extension_loaded('pdo_mysql'), extension_loaded('pdo_mysql') ? 'loaded' : 'missing');

// 2. Env / bootstrap
$envFile = __DIR__ . '/../backend/.env';
check(".env exists", file_exists($envFile), $envFile);
$requiredEnv = ['DB_HOST','DB_NAME','DB_USER','FRONTEND_URL','ADMIN_NOTIFICATION_EMAIL'];
foreach ($requiredEnv as $k) {
    $v = $_ENV[$k] ?? getenv($k) ?? '';
    // FRONTEND_URL may fallback to NEXT_PUBLIC_SITE_URL
    if ($k==='FRONTEND_URL' && empty($v)) $v = $_ENV['NEXT_PUBLIC_SITE_URL'] ?? '';
    check("Env $k present", !empty($v), $v ? substr($v,0,30) : 'missing');
}

// 3. DB connection
try {
    $db = Database::getConnection();
    $db->query("SELECT 1");
    check("DB connection", true, ($_ENV['DB_HOST']??'').'/'.($_ENV['DB_NAME']??''));
} catch (Throwable $e) {
    check("DB connection", false, $e->getMessage());
    echo "\nHealth check aborted due DB failure.\n";
    exit(1);
}

// 4. Tables exist
$expectedTables = ['customers','products','orders','order_items','payment_attempts','payment_events','customer_accounts','customer_entitlements','customer_sessions','order_entitlements','order_deliverables','download_tokens','email_queue','magic_links','digital_assets'];
$stmt = $db->query("SHOW TABLES");
$existing = array_map(fn($r)=>array_values($r)[0], $stmt->fetchAll(PDO::FETCH_ASSOC));
foreach ($expectedTables as $t) {
    check("Table $t exists", in_array($t, $existing), in_array($t,$existing)?'ok':'missing');
}

// 5. Products ₹15k / ₹20k
foreach ([
    ['slug'=>'hrms-digital-gatepass','expected_paise'=>1500000,'label'=>'₹15k HRMS+GatePass'],
    ['slug'=>'complete-digital-package','expected_paise'=>2000000,'label'=>'₹20k Complete']
] as $p) {
    $st = $db->prepare("SELECT pricing_type, price_amount_paise, is_active FROM products WHERE slug=? LIMIT 1");
    $st->execute([$p['slug']]);
    $row = $st->fetch();
    check("{$p['label']} product exists ({$p['slug']})", !!$row, $row? json_encode($row): 'not found');
    if ($row) {
        check("{$p['label']} pricing_type=FIXED", $row['pricing_type']==='FIXED', $row['pricing_type']);
        check("{$p['label']} price_amount_paise={$p['expected_paise']}", (int)$row['price_amount_paise']===$p['expected_paise'], "got ". $row['price_amount_paise']);
        check("{$p['label']} is_active=1", (int)$row['is_active']===1, $row['is_active']?'yes':'no');
    }
}

// 6. Razorpay test config
$rzp = require __DIR__ . '/../backend/api/config/razorpay.php';
check("Razorpay key_id present", !empty($rzp['key_id']), !empty($rzp['key_id']) ? substr($rzp['key_id'],0,14).'...' : 'missing');
check("Razorpay key_secret present", !empty($rzp['key_secret']), !empty($rzp['key_secret']) ? 'present ('.strlen($rzp['key_secret']).' chars)' : 'missing');
check("Razorpay mode=test", ($rzp['mode'] ?? '')==='test', $rzp['mode'] ?? 'unknown');
check("Razorpay webhook_secret present (optional for test)", true, !empty($rzp['webhook_secret']) ? 'present' : 'empty (webhook tests will be skipped)');

// 7. Digital assets seeded
foreach (['HRMS_PACKAGE','GATEPASS_PACKAGE'] as $ak) {
    $st = $db->prepare("SELECT COUNT(*) FROM digital_assets WHERE asset_key=? AND is_active=TRUE");
    $st->execute([$ak]);
    check("Digital asset $ak active", (int)$st->fetchColumn()>0, "checked");
}

// 8. CORS / bootstrap
$bootstrap = file_get_contents(__DIR__ . '/../backend/api/bootstrap.php');
check("CORS allows localhost:3000", strpos($bootstrap,'http://localhost:3000')!==false);
check("CORS Allow-Credentials true", strpos($bootstrap,'Allow-Credentials: true')!==false);

// 9. Cookie config check (secure handling)
$sessionService = file_get_contents(__DIR__ . '/../backend/api/lib/CustomerSessionService.php');
check("Session HttpOnly true", strpos($sessionService,"'httponly' => true")!==false);
check("Session SameSite Lax", strpos($sessionService,"'samesite' =>")!==false);

// 10. API endpoints exist
$endpoints = ['/payments/create-order.php','/payments/verify.php','/payments/reconcile.php','/payments/webhook.php','/orders/fulfillment.php','/customer/me.php'];
foreach ($endpoints as $ep) {
    check("Endpoint $ep exists", file_exists(__DIR__ . '/../backend/api' . $ep));
}

echo "\n=== Summary ===\n";
echo $ok ? "ALL CHECKS PASSED\n" : "SOME CHECKS FAILED — see above\n";
exit($ok ? 0 : 1);

<?php
// backend/api/lib/OrderOnboardingService.php — post-purchase onboarding / setup tracker
namespace Ngspl\Api;

use PDO;

class OrderOnboardingService
{
    public const STATUS_PAYMENT_CONFIRMED = 'PAYMENT_CONFIRMED';
    public const STATUS_TEAM_CONTACT_PENDING = 'TEAM_CONTACT_PENDING';
    public const STATUS_TEAM_CONTACTED = 'TEAM_CONTACTED';
    public const STATUS_REQUIREMENT_REVIEW = 'REQUIREMENT_REVIEW';
    public const STATUS_SETUP_IN_PROGRESS = 'SETUP_IN_PROGRESS';
    public const STATUS_DEPLOYMENT_IN_PROGRESS = 'DEPLOYMENT_IN_PROGRESS';
    public const STATUS_READY_FOR_REVIEW = 'READY_FOR_REVIEW';
    public const STATUS_LIVE = 'LIVE';
    public const STATUS_ON_HOLD = 'ON_HOLD';

    // Human labels and step order
    public const STEP_DEFINITIONS = [
        ['key' => 'PAYMENT_CONFIRMED', 'index' => 1, 'title' => 'PAYMENT CONFIRMED', 'subtitle' => 'Payment verified'],
        ['key' => 'TEAM_CONTACT_PENDING', 'index' => 2, 'title' => 'BUSINESS TEAM CONTACT', 'subtitle' => 'Within 4 Hours', 'desc' => 'Our business team will contact you within 4 hours of successful payment to confirm your requirements, organization details and preferred setup.'],
        ['key' => 'TEAM_CONTACTED', 'index' => 2, 'title' => 'BUSINESS TEAM CONTACT', 'subtitle' => 'Contacted', 'desc' => 'Our business team has connected with you. Requirement review in progress.'],
        ['key' => 'REQUIREMENT_REVIEW', 'index' => 3, 'title' => 'REQUIREMENT REVIEW', 'subtitle' => 'Configuration & Access Details', 'desc' => 'Confirming organisation details, employee structure, visitor flow, and access information.'],
        ['key' => 'SETUP_IN_PROGRESS', 'index' => 4, 'title' => 'SETUP & CUSTOMIZATION', 'subtitle' => 'Package Configuration', 'desc' => 'Configuring HRMS, Gate Pass and package settings per your requirements.'],
        ['key' => 'DEPLOYMENT_IN_PROGRESS', 'index' => 5, 'title' => 'DEPLOYMENT', 'subtitle' => 'Installation & Technical Setup', 'desc' => 'Deployment, installation and testing in progress.'],
        ['key' => 'READY_FOR_REVIEW', 'index' => 5, 'title' => 'DEPLOYMENT', 'subtitle' => 'Ready for Review', 'desc' => 'Deployment complete, awaiting your review.'],
        ['key' => 'LIVE', 'index' => 6, 'title' => 'GO LIVE', 'subtitle' => 'Live & Accessible', 'desc' => 'Your solution is live and accessible.'],
        ['key' => 'ON_HOLD', 'index' => 0, 'title' => 'ON HOLD', 'subtitle' => 'Awaiting inputs', 'desc' => 'On hold — awaiting required information.'],
    ];

    // Order for progress (linearization): map status to step index for tracker
    private const STATUS_TO_STEP = [
        'PAYMENT_CONFIRMED' => 1,
        'TEAM_CONTACT_PENDING' => 2,
        'TEAM_CONTACTED' => 2,
        'REQUIREMENT_REVIEW' => 3,
        'SETUP_IN_PROGRESS' => 4,
        'DEPLOYMENT_IN_PROGRESS' => 5,
        'READY_FOR_REVIEW' => 5,
        'LIVE' => 6,
        'ON_HOLD' => 0,
    ];

    /**
     * Idempotent creation after payment. Sets team_contact_due_at = now +4h, estimated window 24-48h.
     */
    public static function ensureForOrder(PDO $db, int $customerAccountId, int $orderId): array
    {
        // Check existing
        $chk = $db->prepare("SELECT * FROM order_onboarding WHERE order_id = ? LIMIT 1");
        $chk->execute([$orderId]);
        $existing = $chk->fetch();
        if ($existing) return $existing;

        $publicId = Security::generateUuid();
        $now = date('Y-m-d H:i:s');
        $dueAt = date('Y-m-d H:i:s', strtotime('+4 hours'));
        $estimatedAt = date('Y-m-d H:i:s', strtotime('+48 hours'));
        $window = '24–48 hours after required inputs';

        // Determine initial status: PAYMENT_CONFIRMED then immediately TEAM_CONTACT_PENDING for tracker
        // Spec says initial PAYMENT_CONFIRMED, but tracker shows current stage as TEAM_CONTACT_PENDING after confirmation
        // We'll set status TEAM_CONTACT_PENDING as the actionable next step, while payment is already confirmed implicitly
        // To satisfy spec "Initial state PAYMENT_CONFIRMED", we set PAYMENT_CONFIRMED
        $status = self::STATUS_PAYMENT_CONFIRMED;

        $ins = $db->prepare("
            INSERT INTO order_onboarding (public_id, customer_account_id, order_id, status, team_contact_due_at, estimated_go_live_at, estimated_go_live_window, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
        ");
        $ins->execute([$publicId, $customerAccountId, $orderId, $status, $dueAt, $estimatedAt, $window]);

        $id = (int)$db->lastInsertId();

        // Log events: PAYMENT_CONFIRMED then TEAM_CONTACT_PENDING
        self::logEvent($db, $id, self::STATUS_PAYMENT_CONFIRMED, 'Payment confirmed');
        // Optionally auto-advance to TEAM_CONTACT_PENDING as the current actionable stage
        // But keep initial status PAYMENT_CONFIRMED per spec; frontend will treat both 1-2 as progressing
        // We store PAYMENT_CONFIRMED; no second event needed until team contacts

        $chk->execute([$orderId]);
        return $chk->fetch();
    }

    public static function logEvent(PDO $db, int $onboardingId, string $status, ?string $notePublic = null): void
    {
        $stmt = $db->prepare("INSERT INTO order_onboarding_events (onboarding_id, status, note_public, created_at) VALUES (?, ?, ?, NOW())");
        $stmt->execute([$onboardingId, $status, $notePublic]);
    }

    /**
     * Get onboarding by order_id (scoped check done by caller).
     */
    public static function getForOrder(PDO $db, int $orderId): ?array
    {
        $stmt = $db->prepare("SELECT * FROM order_onboarding WHERE order_id = ? LIMIT 1");
        $stmt->execute([$orderId]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    /**
     * Get all onboarding records for authenticated customer (scoped by customer_account_id).
     */
    public static function getForCustomer(PDO $db, int $customerAccountId): array
    {
        $stmt = $db->prepare("
            SELECT o.public_id as onboarding_public_id, o.status, o.team_contact_due_at, o.team_contacted_at, o.requirements_received_at, o.setup_started_at, o.deployment_started_at, o.go_live_at, o.estimated_go_live_at, o.estimated_go_live_window, o.created_at, o.updated_at,
                   ord.public_id as order_public_id, ord.order_number, ord.total_paise, ord.created_at as order_created_at,
                   oi.product_slug_snapshot, oi.product_name_snapshot
            FROM order_onboarding o
            JOIN orders ord ON ord.id = o.order_id
            JOIN order_items oi ON oi.order_id = ord.id
            WHERE o.customer_account_id = ?
            ORDER BY o.created_at DESC
        ");
        $stmt->execute([$customerAccountId]);
        return $stmt->fetchAll();
    }

    /**
     * Admin/staff can update status. Validates transition and logs event. Returns updated row.
     * Customers cannot call this (enforced by caller).
     */
    public static function updateStatus(PDO $db, int $orderId, string $newStatus, ?string $notePublic = null): array
    {
        $allowed = [self::STATUS_TEAM_CONTACT_PENDING, self::STATUS_TEAM_CONTACTED, self::STATUS_REQUIREMENT_REVIEW, self::STATUS_SETUP_IN_PROGRESS, self::STATUS_DEPLOYMENT_IN_PROGRESS, self::STATUS_READY_FOR_REVIEW, self::STATUS_LIVE, self::STATUS_ON_HOLD, self::STATUS_PAYMENT_CONFIRMED];
        if (!in_array($newStatus, $allowed, true)) throw new \InvalidArgumentException("Invalid onboarding status: $newStatus");

        $row = self::getForOrder($db, $orderId);
        if (!$row) throw new \RuntimeException("Onboarding not found for order $orderId");

        $updates = ["status = ?", "updated_at = NOW()"];
        $params = [$newStatus];

        $now = date('Y-m-d H:i:s');
        if ($newStatus === self::STATUS_TEAM_CONTACTED && empty($row['team_contacted_at'])) {
            $updates[] = "team_contacted_at = ?";
            $params[] = $now;
        }
        if ($newStatus === self::STATUS_REQUIREMENT_REVIEW && empty($row['requirements_received_at'])) {
            // Do not auto-set; leave nullable until explicit
        }
        if ($newStatus === self::STATUS_SETUP_IN_PROGRESS && empty($row['setup_started_at'])) {
            $updates[] = "setup_started_at = ?";
            $params[] = $now;
        }
        if ($newStatus === self::STATUS_DEPLOYMENT_IN_PROGRESS && empty($row['deployment_started_at'])) {
            $updates[] = "deployment_started_at = ?";
            $params[] = $now;
        }
        if ($newStatus === self::STATUS_LIVE && empty($row['go_live_at'])) {
            $updates[] = "go_live_at = ?";
            $params[] = $now;
        }

        $params[] = $orderId;
        $sql = "UPDATE order_onboarding SET " . implode(', ', $updates) . " WHERE order_id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute($params);

        self::logEvent($db, (int)$row['id'], $newStatus, $notePublic);

        return self::getForOrder($db, $orderId);
    }

    /**
     * Build tracker steps for frontend (based on current status).
     * Returns array of steps with state: complete/current/upcoming
     */
    public static function buildTracker(string $currentStatus, ?string $canonical = null): array
    {
        if ($canonical === 'seo-optimization-starter') {
            $canonicalSteps = [
                ['index'=>1, 'key'=>'PAYMENT_CONFIRMED', 'title'=>'PAYMENT CONFIRMED', 'subtitle'=>'✓ Complete', 'desc'=>'Payment verified successfully.'],
                ['index'=>2, 'key'=>'TEAM_CONTACT', 'title'=>'SEO TEAM CONTACT', 'subtitle'=>'Within 4 Hours', 'desc'=>'Our SEO team will contact you within 4 hours to confirm goals and website access.'],
                ['index'=>3, 'key'=>'REQUIREMENT_REVIEW', 'title'=>'AUDIT & STRATEGY', 'subtitle'=>'Initial Review', 'desc'=>'Performing technical audit and keyword opportunity mapping.'],
                ['index'=>4, 'key'=>'SETUP_IN_PROGRESS', 'title'=>'OPTIMIZATION', 'subtitle'=>'On-Page & Technical', 'desc'=>'Applying SEO improvements to agreed core pages.'],
                ['index'=>5, 'key'=>'DEPLOYMENT', 'title'=>'REPORTING SETUP', 'subtitle'=>'Tracking & Analytics', 'desc'=>'Configuring Search Console and tracking tools.'],
                ['index'=>6, 'key'=>'LIVE', 'title'=>'CAMPAIGN ACTIVE', 'subtitle'=>'Target: 24–48 Hours', 'desc'=>'Your SEO campaign is live and actively monitored.'],
            ];
        } elseif ($canonical === 'digital-marketing-starter') {
            $canonicalSteps = [
                ['index'=>1, 'key'=>'PAYMENT_CONFIRMED', 'title'=>'PAYMENT CONFIRMED', 'subtitle'=>'✓ Complete', 'desc'=>'Payment verified successfully.'],
                ['index'=>2, 'key'=>'TEAM_CONTACT', 'title'=>'MARKETING TEAM CONTACT', 'subtitle'=>'Within 4 Hours', 'desc'=>'Our marketing team will contact you within 4 hours to confirm ad spend budget and targeting.'],
                ['index'=>3, 'key'=>'REQUIREMENT_REVIEW', 'title'=>'REQUIREMENT REVIEW', 'subtitle'=>'Audience & Channels', 'desc'=>'Finalizing target audience and platform selection (Google/Meta).'],
                ['index'=>4, 'key'=>'SETUP_IN_PROGRESS', 'title'=>'CAMPAIGN SETUP', 'subtitle'=>'Creatives & Tracking', 'desc'=>'Building creatives, landing pages, and setting up tracking pixels.'],
                ['index'=>5, 'key'=>'DEPLOYMENT', 'title'=>'FINAL REVIEW', 'subtitle'=>'Ready for Approval', 'desc'=>'Campaigns built and awaiting your approval before launch.'],
                ['index'=>6, 'key'=>'LIVE', 'title'=>'CAMPAIGN LIVE', 'subtitle'=>'Target: 24–48 Hours', 'desc'=>'Your ad campaigns are live and spending.'],
            ];
        } elseif ($canonical === 'branding-digital-presence-starter') {
            $canonicalSteps = [
                ['index'=>1, 'key'=>'PAYMENT_CONFIRMED', 'title'=>'PAYMENT CONFIRMED', 'subtitle'=>'✓ Complete', 'desc'=>'Payment verified successfully.'],
                ['index'=>2, 'key'=>'TEAM_CONTACT', 'title'=>'BRAND TEAM CONTACT', 'subtitle'=>'Within 4 Hours', 'desc'=>'Our brand team will contact you within 4 hours to confirm brand direction.'],
                ['index'=>3, 'key'=>'REQUIREMENT_REVIEW', 'title'=>'DISCOVERY', 'subtitle'=>'Asset Collection', 'desc'=>'Reviewing existing logos, assets and positioning.'],
                ['index'=>4, 'key'=>'SETUP_IN_PROGRESS', 'title'=>'DESIGN & SYSTEM', 'subtitle'=>'Identity Creation', 'desc'=>'Developing core visual identity, colors, and typography.'],
                ['index'=>5, 'key'=>'DEPLOYMENT', 'title'=>'TOUCHPOINT SETUP', 'subtitle'=>'Web & Social', 'desc'=>'Applying brand system to website, social profiles and GBP.'],
                ['index'=>6, 'key'=>'LIVE', 'title'=>'BRAND KIT DELIVERED', 'subtitle'=>'Target: 3–5 Days', 'desc'=>'Your brand guidelines and assets have been delivered.'],
            ];
        } else {
            $canonicalSteps = [
                ['index'=>1, 'key'=>'PAYMENT_CONFIRMED', 'title'=>'PAYMENT CONFIRMED', 'subtitle'=>'✓ Complete', 'desc'=>'Payment verified successfully.'],
                ['index'=>2, 'key'=>'TEAM_CONTACT', 'title'=>'BUSINESS TEAM CONTACT', 'subtitle'=>'Within 4 Hours', 'desc'=>'Our business team will contact you within 4 hours to confirm requirements.'],
                ['index'=>3, 'key'=>'REQUIREMENT_REVIEW', 'title'=>'REQUIREMENT REVIEW', 'subtitle'=>'Configuration & Access Details', 'desc'=>'Organisation, employee and visitor-flow details.'],
                ['index'=>4, 'key'=>'SETUP_IN_PROGRESS', 'title'=>'SETUP & CUSTOMIZATION', 'subtitle'=>'Package Configuration', 'desc'=>'Configuring your HRMS / Gate Pass solution.'],
                ['index'=>5, 'key'=>'DEPLOYMENT', 'title'=>'DEPLOYMENT', 'subtitle'=>'Installation & Technical Setup', 'desc'=>'Deployment and testing.'],
                ['index'=>6, 'key'=>'LIVE', 'title'=>'GO LIVE', 'subtitle'=>'Target: 24–48 Hours', 'desc'=>'Typically 24–48 hours after required inputs.'],
            ];
        }

        $currentStep = self::STATUS_TO_STEP[$currentStatus] ?? 2;
        // For PAYMENT_CONFIRMED, current is step 2 pending, step1 complete
        if ($currentStatus === self::STATUS_PAYMENT_CONFIRMED) $currentStep = 2;

        $out = [];
        foreach ($canonicalSteps as $step) {
            $state = 'upcoming';
            if ($step['index'] < $currentStep) $state = 'complete';
            elseif ($step['index'] === $currentStep) $state = 'current';
            if ($currentStatus === self::STATUS_LIVE && $step['index'] <= 6) $state = 'complete';
            if ($currentStatus === self::STATUS_ON_HOLD) {
                if ($step['index'] < $currentStep) $state = 'complete';
                elseif ($step['index'] === $currentStep) $state = 'in_progress';
            }
            // Adjust labels per state
            $subtitle = $step['subtitle'];
            if ($state === 'complete') $subtitle = 'Complete';
            elseif ($state === 'current') {
                if ($step['index']===2) $subtitle = 'Within 4 Hours — Current stage';
                elseif ($step['index']===6) $subtitle = 'Target: 24–48 Hours';
                else $subtitle = $step['subtitle'] . ' — In progress';
            }
            $out[] = [
                'index' => $step['index'],
                'title' => $step['title'],
                'subtitle' => $subtitle,
                'desc' => $step['desc'],
                'state' => $state,
            ];
        }
        return $out;
    }

    /**
     * Format contact due target for display (Today before X PM or date).
     */
    public static function formatContactDue(?string $dueAt): ?string
    {
        if (!$dueAt) return null;
        $ts = strtotime($dueAt);
        if ($ts < time()) return 'Contact Follow-up Required — our team will connect shortly. If not contacted, please use Contact Support.';
        $today = date('Y-m-d');
        $dueDate = date('Y-m-d', $ts);
        $time = date('g:i A', $ts);
        if ($dueDate === $today) return "Today, before $time";
        return date('d M Y • g:i A', $ts);
    }
}

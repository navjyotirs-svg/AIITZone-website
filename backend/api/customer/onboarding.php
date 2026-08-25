<?php
// backend/api/customer/onboarding.php — authenticated customer onboarding status (read-only)
require_once __DIR__ . '/../bootstrap.php';

use Ngspl\Api\Database;
use Ngspl\Api\Response;
use Ngspl\Api\CustomerSessionService;
use Ngspl\Api\OrderOnboardingService;

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    Response::error('METHOD_NOT_ALLOWED', 'Method not allowed', 405);
}

try {
    $db = Database::getConnection();
    $account = CustomerSessionService::getAuthenticatedAccount($db);
    if (!$account) {
        Response::error('UNAUTHORIZED', 'Please sign in to view your setup status.', 401);
    }

    $records = OrderOnboardingService::getForCustomer($db, (int)$account['id']);

    $data = [];
    foreach ($records as $r) {
        $slug = $r['product_slug_snapshot'];
        // Normalize alias for plan detection
        $aliases = ['complete-digital-business-package'=>'complete-digital-package','complete-digital'=>'complete-digital-package','hrms-gatepass'=>'hrms-digital-gatepass'];
        $canonical = $aliases[$slug] ?? $slug;
        $isComplete = in_array($canonical, ['complete-digital-package'], true);
        $isHrmsGatepass = $canonical === 'hrms-digital-gatepass';
        $isHrmsOnly = $canonical === 'hrms-package';
        $isSeoStarter = in_array($canonical, ['seo-optimization-starter','seo-optimization'], true);
        $isDmStarter = in_array($canonical, ['digital-marketing-starter','digital-marketing'], true);
        $isBrandingStarter = in_array($canonical, ['branding-digital-presence-starter','branding-digital-presence'], true);

        // Build tracker steps (6) with states
        $tracker = OrderOnboardingService::buildTracker($r['status'], $canonical);

        // Contact due display
        $contactDueDisplay = OrderOnboardingService::formatContactDue($r['team_contact_due_at']);
        $isOverdue = strtotime($r['team_contact_due_at']) < time() && !in_array($r['status'], ['TEAM_CONTACTED','REQUIREMENT_REVIEW','SETUP_IN_PROGRESS','DEPLOYMENT_IN_PROGRESS','READY_FOR_REVIEW','LIVE'], true);

        // Required checklist per plan
        $checklist = [];
        if ($isHrmsOnly || $isHrmsGatepass || $isComplete) {
            $checklist = ['Company / Organisation Name','Logo','Employee count','Department structure','Attendance rules','Leave rules'];
        }
        if ($isHrmsGatepass || $isComplete) {
            $checklist = array_merge($checklist, ['Gate locations','Visitor approval flow','Authorized approvers']);
        }
        if ($isComplete) {
            $checklist = array_merge($checklist, ['Domain/hosting details (for custom projects)','Brand/content requirements for website/app']);
        }
        if ($isSeoStarter) {
            $checklist = ['Website URL','Target locations','Priority products/services','Target audience','Current search goals','Google Business Profile access (if applicable)','Analytics/Search Console access (where appropriate)'];
        }
        if ($isDmStarter) {
            $checklist = ['Business objective','Target audience','Target locations','Preferred channels (Google/Meta)','Advertising budget (separate from ₹14,999 service fee)','Landing page URL','Existing ad account access','Creative assets if available'];
        }
        if ($isBrandingStarter) {
            $checklist = ['Existing logo (if available)','Current website URL','Brand objectives','Target audience & positioning','Existing brand colors/assets','Required digital touchpoints (website/social/GBP/landing)','Brand inspiration examples'];
        }
        $checklist = array_values(array_unique($checklist));

        // Events (public only)
        $evStmt = $db->prepare("SELECT status, note_public, created_at FROM order_onboarding_events WHERE onboarding_id = (SELECT id FROM order_onboarding WHERE order_id = (SELECT id FROM orders WHERE public_id = ? LIMIT 1) LIMIT 1) ORDER BY created_at ASC");
        $evStmt->execute([$r['order_public_id']]);
        $events = $evStmt->fetchAll();

        $data[] = [
            'onboarding_public_id' => $r['onboarding_public_id'],
            'order' => [
                'public_id' => $r['order_public_id'],
                'order_number' => $r['order_number'],
                'total_paise' => (int)$r['total_paise'],
                'created_at' => $r['order_created_at'],
                'product' => ['slug' => $slug, 'name' => $r['product_name_snapshot'], 'canonical' => $canonical, 'is_complete_package' => $isComplete, 'is_hrms_gatepass' => $isHrmsGatepass],
            ],
            'status' => $r['status'],
            'tracker' => $tracker,
            'contact' => [
                'due_at' => $r['team_contact_due_at'],
                'due_display' => $contactDueDisplay,
                'is_overdue' => $isOverdue,
                'contacted_at' => $r['team_contacted_at'],
            ],
            'timeline' => [
                'estimated_go_live_at' => $r['estimated_go_live_at'],
                'estimated_window' => $r['estimated_go_live_window'],
                'go_live_at' => $r['go_live_at'],
            ],
            'timestamps' => [
                'created_at' => $r['created_at'],
                'updated_at' => $r['updated_at'],
                'team_contacted_at' => $r['team_contacted_at'],
                'requirements_received_at' => $r['requirements_received_at'],
                'setup_started_at' => $r['setup_started_at'],
                'deployment_started_at' => $r['deployment_started_at'],
                'go_live_at' => $r['go_live_at'],
            ],
            'checklist' => $checklist,
            'support_note' => 'Your implementation representative will guide you through the secure access process. Please do not share passwords via portal text fields.',
            'events' => $events,
        ];
    }

    Response::success(['onboardings' => $data]);

} catch (\Throwable $e) {
    error_log("[onboarding] ".$e->getMessage());
    throw $e;
}

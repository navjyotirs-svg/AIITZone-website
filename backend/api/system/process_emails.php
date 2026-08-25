<?php
// backend/api/system/process_emails.php
require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../lib/EmailService.php';

// This endpoint is meant to be called internally or via a cron job
// It triggers the email queue processing.

\Ngspl\Api\EmailService::processQueue();

\Ngspl\Api\Response::success(['message' => 'Queue processed']);

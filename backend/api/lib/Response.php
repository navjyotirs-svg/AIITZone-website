<?php
// backend/api/lib/Response.php
namespace Ngspl\Api;

class Response {
    public static function json(array $data, int $statusCode = 200): void {
        http_response_code($statusCode);
        header('Content-Type: application/json');
        // CORS handled in bootstrap.php (origin-specific, credentials-aware). Do not override with *.
        // Ensure JSON is not preceded by any output (BOM/whitespace would break parsing).

        echo json_encode($data);
        exit;
    }

    public static function error(string $code, string $message, int $statusCode = 400): void {
        self::json([
            'success' => false,
            'error' => [
                'code' => $code,
                'message' => $message
            ]
        ], $statusCode);
    }

    public static function success(array $data = []): void {
        self::json([
            'success' => true,
            'data' => $data
        ]);
    }
}

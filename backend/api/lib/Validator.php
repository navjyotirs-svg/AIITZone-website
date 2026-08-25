<?php
// backend/api/lib/Validator.php
namespace Ngspl\Api;

class Validator {
    
    public static function required(array $data, array $fields): array {
        $missing = [];
        foreach ($fields as $field) {
            if (!isset($data[$field])) {
                $missing[] = $field;
            } elseif (is_array($data[$field])) {
                // If it's an array, we consider it valid (not missing), unless empty check is specifically needed
                continue;
            } elseif (trim((string)$data[$field]) === '') {
                $missing[] = $field;
            }
        }
        return $missing;
    }

    public static function validateEmail(string $email): bool {
        return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
    }

    public static function validatePhone(string $phone): bool {
        // Basic length validation, could be improved with regex
        $cleaned = preg_replace('/[^0-9+]/', '', $phone);
        return strlen($cleaned) >= 10 && strlen($cleaned) <= 15;
    }

    /**
     * Helper to read JSON request body safely
     */
    public static function getJsonPayload(): array {
        $json = file_get_contents('php://input');
        if (empty($json)) {
            return [];
        }
        
        $data = json_decode($json, true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            Response::error('INVALID_JSON', 'Malformed JSON payload.', 400);
        }
        
        return $data;
    }
}

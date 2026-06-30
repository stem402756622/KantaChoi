<?php
// Database configuration (optional, for future use)
define('DB_HOST', 'localhost');
define('DB_NAME', 'karaoke');
define('DB_USER', 'root');
define('DB_PASS', '');

// File upload configuration
define('UPLOAD_DIR', __DIR__ . '/../uploads/');
define('MAX_FILE_SIZE', 500 * 1024 * 1024); // 500MB
define('ALLOWED_EXTENSIONS', ['mp4', 'avi', 'mov', 'mkv', 'webm']);

// USB scan configuration
define('USB_SCAN_PATHS', [
    'D:/',
    'E:/',
    'F:/',
    'G:/',
    'H:/',
    'I:/',
]);

// Create upload directory if it doesn't exist
if (!file_exists(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0777, true);
}

// Helper function to sanitize filenames
function sanitizeFilename($filename) {
    $filename = preg_replace('/[^a-zA-Z0-9._-]/', '_', $filename);
    return $filename;
}

// Helper function to get file extension
function getFileExtension($filename) {
    return strtolower(pathinfo($filename, PATHINFO_EXTENSION));
}

// Helper function to check if file is video
function isVideoFile($filename) {
    $ext = getFileExtension($filename);
    return in_array($ext, ALLOWED_EXTENSIONS);
}

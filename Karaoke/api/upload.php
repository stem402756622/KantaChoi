<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

if (!isset($_FILES['video']) || $_FILES['video']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['error' => 'No file uploaded or upload error']);
    exit;
}

$file = $_FILES['video'];

// Check file size
if ($file['size'] > MAX_FILE_SIZE) {
    http_response_code(400);
    echo json_encode(['error' => 'File too large. Maximum size: ' . (MAX_FILE_SIZE / 1024 / 1024) . 'MB']);
    exit;
}

// Check file extension
$extension = getFileExtension($file['name']);
if (!in_array($extension, ALLOWED_EXTENSIONS)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid file type. Allowed: ' . implode(', ', ALLOWED_EXTENSIONS)]);
    exit;
}

// Generate unique filename
$sanitizedFilename = sanitizeFilename($file['name']);
$uniqueFilename = uniqid() . '_' . $sanitizedFilename;
$uploadPath = UPLOAD_DIR . $uniqueFilename;

// Move uploaded file
if (!move_uploaded_file($file['tmp_name'], $uploadPath)) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to move uploaded file']);
    exit;
}

echo json_encode([
    'success' => true,
    'filename' => $uniqueFilename,
    'originalName' => $file['name'],
    'size' => $file['size'],
    'path' => 'uploads/' . $uniqueFilename
]);

<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$videos = [];

// Scan uploads directory
if (is_dir(UPLOAD_DIR)) {
    $files = scandir(UPLOAD_DIR);
    foreach ($files as $file) {
        if ($file !== '.' && $file !== '..' && isVideoFile($file)) {
            $filepath = UPLOAD_DIR . $file;
            $videos[] = [
                'name' => preg_replace('/^\d+_/', '', $file), // Remove unique prefix for display
                'originalName' => $file,
                'path' => 'uploads/' . $file,
                'size' => filesize($filepath),
                'type' => 'uploaded',
                'uploaded' => filemtime($filepath)
            ];
        }
    }
}

// Sort by upload date (newest first)
usort($videos, function($a, $b) {
    return isset($a['uploaded']) ? $b['uploaded'] - $a['uploaded'] : 0;
});

echo json_encode([
    'success' => true,
    'videos' => $videos,
    'count' => count($videos)
]);

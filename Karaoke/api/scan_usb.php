<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$foundVideos = [];

// Scan potential USB drive paths
foreach (USB_SCAN_PATHS as $drive) {
    if (is_dir($drive)) {
        $videos = scanDirectoryForVideos($drive);
        $foundVideos = array_merge($foundVideos, $videos);
    }
}

echo json_encode([
    'success' => true,
    'videos' => $foundVideos,
    'count' => count($foundVideos)
]);

function scanDirectoryForVideos($directory, $maxDepth = 3) {
    $videos = [];
    $iterator = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($directory, RecursiveDirectoryIterator::SKIP_DOTS),
        RecursiveIteratorIterator::SELF_FIRST,
        RecursiveIteratorIterator::CATCH_GET_CHILD
    );
    
    $iterator->setMaxDepth($maxDepth);
    
    foreach ($iterator as $file) {
        if ($file->isFile()) {
            $filename = $file->getFilename();
            if (isVideoFile($filename)) {
                $videos[] = [
                    'name' => $filename,
                    'path' => $file->getPathname(),
                    'size' => $file->getSize(),
                    'type' => 'usb'
                ];
            }
        }
    }
    
    return $videos;
}

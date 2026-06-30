<?php
require_once 'api/config.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kanta Choi!</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>🎤 Kanta Choi!</h1>
        </header>

        <div class="main-content">
            <!-- Video Player Section -->
            <div class="player-section">
                <video id="videoPlayer" controls>
                    <source src="" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
                <div class="player-controls">
                    <button id="prevBtn">⏮ Previous</button>
                    <button id="playPauseBtn">▶ Play</button>
                    <button id="nextBtn">Next ⏭</button>
                    <button id="volumeBtn">🔊</button>
                    <button id="fullscreenBtn">⛶ Fullscreen</button>
                </div>
                <div class="video-info">
                    <h3 id="currentVideoTitle">No video selected</h3>
                </div>
            </div>

            <!-- Upload Section -->
            <div class="upload-section">
                <h2>Upload Video</h2>
                <form id="uploadForm" enctype="multipart/form-data">
                    <div class="upload-area">
                        <input type="file" id="videoFile" name="video" accept="video/mp4,video/*" required>
                        <label for="videoFile" class="upload-label">
                            <span>📁 Choose MP4 file or drag & drop</span>
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary">Upload Video</button>
                </form>
                <div id="uploadProgress" class="progress-bar hidden">
                    <div class="progress-fill"></div>
                </div>
            </div>

            <!-- USB Scan Section -->
            <div class="usb-section">
                <h2>USB Video Scanner</h2>
                <button id="scanUsbBtn" class="btn btn-secondary">🔍 Scan USB Drive</button>
                <div id="usbStatus" class="status-message"></div>
            </div>

            <!-- Video Library -->
            <div class="library-section">
                <h2>Video Library</h2>
                <div class="library-controls">
                    <input type="text" id="searchInput" placeholder="Search videos...">
                    <button id="refreshLibraryBtn" class="btn btn-secondary">🔄 Refresh</button>
                </div>
                <div id="videoLibrary" class="video-grid">
                    <!-- Videos will be loaded here -->
                </div>
            </div>
        </div>
    </div>

    <script src="js/main.js"></script>
</body>
</html>

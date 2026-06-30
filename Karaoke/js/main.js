// Video player state
let currentVideoIndex = -1;
let videoLibrary = [];
let filteredLibrary = [];

// DOM elements
const videoPlayer = document.getElementById('videoPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const volumeBtn = document.getElementById('volumeBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const currentVideoTitle = document.getElementById('currentVideoTitle');
const uploadForm = document.getElementById('uploadForm');
const videoFile = document.getElementById('videoFile');
const uploadProgress = document.getElementById('uploadProgress');
const scanUsbBtn = document.getElementById('scanUsbBtn');
const usbStatus = document.getElementById('usbStatus');
const searchInput = document.getElementById('searchInput');
const refreshLibraryBtn = document.getElementById('refreshLibraryBtn');
const videoLibraryEl = document.getElementById('videoLibrary');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadVideoLibrary();
    setupEventListeners();
});

function setupEventListeners() {
    // Video player controls
    playPauseBtn.addEventListener('click', togglePlayPause);
    prevBtn.addEventListener('click', playPrevious);
    nextBtn.addEventListener('click', playNext);
    volumeBtn.addEventListener('click', toggleMute);
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    // Video events
    videoPlayer.addEventListener('play', () => {
        playPauseBtn.textContent = '⏸ Pause';
    });
    
    videoPlayer.addEventListener('pause', () => {
        playPauseBtn.textContent = '▶ Play';
    });
    
    videoPlayer.addEventListener('ended', () => {
        playNext();
    });
    
    // Upload form
    uploadForm.addEventListener('submit', handleUpload);
    videoFile.addEventListener('change', handleFileSelect);
    
    // USB scan
    scanUsbBtn.addEventListener('click', scanUsb);
    
    // Library controls
    searchInput.addEventListener('input', filterVideos);
    refreshLibraryBtn.addEventListener('click', loadVideoLibrary);
    
    // Drag and drop
    const uploadLabel = document.querySelector('.upload-label');
    uploadLabel.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadLabel.style.background = 'rgba(233, 69, 96, 0.2)';
    });
    
    uploadLabel.addEventListener('dragleave', () => {
        uploadLabel.style.background = '';
    });
    
    uploadLabel.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadLabel.style.background = '';
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            videoFile.files = files;
            handleFileSelect();
        }
    });
}

function togglePlayPause() {
    if (videoPlayer.paused) {
        videoPlayer.play();
    } else {
        videoPlayer.pause();
    }
}

function playPrevious() {
    if (filteredLibrary.length === 0) return;
    
    currentVideoIndex = (currentVideoIndex - 1 + filteredLibrary.length) % filteredLibrary.length;
    playVideo(currentVideoIndex);
}

function playNext() {
    if (filteredLibrary.length === 0) return;
    
    currentVideoIndex = (currentVideoIndex + 1) % filteredLibrary.length;
    playVideo(currentVideoIndex);
}

function toggleMute() {
    videoPlayer.muted = !videoPlayer.muted;
    volumeBtn.textContent = videoPlayer.muted ? '🔇' : '🔊';
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        videoPlayer.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

function playVideo(index) {
    if (index < 0 || index >= filteredLibrary.length) return;
    
    const video = filteredLibrary[index];
    videoPlayer.src = video.path;
    videoPlayer.play();
    currentVideoTitle.textContent = video.name;
    currentVideoIndex = index;
    
    // Update active state in library
    document.querySelectorAll('.video-item').forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
}

function handleFileSelect() {
    const file = videoFile.files[0];
    if (file) {
        document.querySelector('.upload-label span').textContent = `📁 ${file.name}`;
    }
}

async function handleUpload(e) {
    e.preventDefault();
    
    const file = videoFile.files[0];
    if (!file) {
        showStatus('Please select a file', 'error');
        return;
    }
    
    const formData = new FormData();
    formData.append('video', file);
    
    uploadProgress.classList.remove('hidden');
    const progressFill = uploadProgress.querySelector('.progress-fill');
    progressFill.style.width = '0%';
    
    try {
        const xhr = new XMLHttpRequest();
        
        xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable) {
                const percentComplete = (e.loaded / e.total) * 100;
                progressFill.style.width = percentComplete + '%';
            }
        });
        
        xhr.addEventListener('load', () => {
            if (xhr.status === 200) {
                const response = JSON.parse(xhr.responseText);
                if (response.success) {
                    showStatus('Video uploaded successfully!', 'success');
                    uploadForm.reset();
                    document.querySelector('.upload-label span').textContent = '📁 Choose MP4 file or drag & drop';
                    loadVideoLibrary();
                } else {
                    showStatus(response.error || 'Upload failed', 'error');
                }
            } else {
                showStatus('Upload failed', 'error');
            }
            uploadProgress.classList.add('hidden');
        });
        
        xhr.addEventListener('error', () => {
            showStatus('Upload failed', 'error');
            uploadProgress.classList.add('hidden');
        });
        
        xhr.open('POST', 'api/upload.php', true);
        xhr.send(formData);
        
    } catch (error) {
        showStatus('Upload failed: ' + error.message, 'error');
        uploadProgress.classList.add('hidden');
    }
}

async function scanUsb() {
    usbStatus.innerHTML = '<div class="info">Scanning USB drives... Please wait.</div>';
    usbStatus.className = 'status-message info';
    
    try {
        const response = await fetch('api/scan_usb.php');
        const data = await response.json();
        
        if (data.success) {
            if (data.count > 0) {
                usbStatus.innerHTML = `<div class="success">Found ${data.count} video(s) on USB drives!</div>`;
                usbStatus.className = 'status-message success';
                
                // Add USB videos to library
                data.videos.forEach(video => {
                    // Check if video already exists in library
                    const exists = videoLibrary.some(v => v.path === video.path);
                    if (!exists) {
                        videoLibrary.push(video);
                    }
                });
                
                renderVideoLibrary();
            } else {
                usbStatus.innerHTML = '<div class="info">No videos found on USB drives. Make sure a USB drive is connected.</div>';
                usbStatus.className = 'status-message info';
            }
        } else {
            usbStatus.innerHTML = '<div class="error">Failed to scan USB drives</div>';
            usbStatus.className = 'status-message error';
        }
    } catch (error) {
        usbStatus.innerHTML = '<div class="error">Error: ' + error.message + '</div>';
        usbStatus.className = 'status-message error';
    }
}

async function loadVideoLibrary() {
    try {
        const response = await fetch('api/library.php');
        const data = await response.json();
        
        if (data.success) {
            videoLibrary = data.videos;
            filteredLibrary = [...videoLibrary];
            renderVideoLibrary();
        }
    } catch (error) {
        console.error('Error loading library:', error);
    }
}

function renderVideoLibrary() {
    videoLibraryEl.innerHTML = '';
    
    if (filteredLibrary.length === 0) {
        videoLibraryEl.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.5);">No videos in library. Upload a video or scan USB drive.</p>';
        return;
    }
    
    filteredLibrary.forEach((video, index) => {
        const item = document.createElement('div');
        item.className = 'video-item';
        if (index === currentVideoIndex) {
            item.classList.add('active');
        }
        
        const sizeMB = (video.size / (1024 * 1024)).toFixed(2);
        
        item.innerHTML = `
            <div class="video-item-name">${video.name}</div>
            <div class="video-item-info">Size: ${sizeMB} MB</div>
            <span class="video-item-type ${video.type}">${video.type.toUpperCase()}</span>
        `;
        
        item.addEventListener('click', () => playVideo(index));
        
        videoLibraryEl.appendChild(item);
    });
}

function filterVideos() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm === '') {
        filteredLibrary = [...videoLibrary];
    } else {
        filteredLibrary = videoLibrary.filter(video => 
            video.name.toLowerCase().includes(searchTerm)
        );
    }
    
    currentVideoIndex = -1;
    renderVideoLibrary();
}

function showStatus(message, type) {
    const statusDiv = document.createElement('div');
    statusDiv.className = `status-message ${type}`;
    statusDiv.textContent = message;
    
    const uploadSection = document.querySelector('.upload-section');
    uploadSection.appendChild(statusDiv);
    
    setTimeout(() => {
        statusDiv.remove();
    }, 5000);
}

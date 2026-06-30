# Karaoke System

A web-based karaoke system with video upload, USB scanning, and playback capabilities.

## Features

- **Video Upload**: Upload MP4 and other video formats via web interface
- **USB Scanning**: Automatically scan connected USB drives for video files
- **Video Player**: Full-featured video player with controls
- **Video Library**: Manage and browse your video collection
- **Search**: Filter videos by name
- **Responsive Design**: Works on desktop and mobile devices

## Requirements

- PHP 7.4 or higher
- Web server (Apache, Nginx, or PHP built-in server)
- Modern web browser with HTML5 video support

## Installation

1. Clone or download this project to your web server directory
2. Ensure the `uploads/` directory has write permissions
3. Configure PHP settings if needed (upload_max_filesize, post_max_size)

## Usage

### Starting the Server

Using PHP built-in server:
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Uploading Videos

1. Click "Choose MP4 file" or drag and drop a video file
2. Click "Upload Video"
3. The video will appear in the library

### Scanning USB Drives

1. Connect a USB drive with video files
2. Click "Scan USB Drive"
3. Found videos will be added to the library

### Playing Videos

1. Click on any video in the library to play it
2. Use the player controls to play/pause, skip, adjust volume, or go fullscreen
3. Videos will auto-play the next one when finished

## Configuration

Edit `api/config.php` to customize:

- `UPLOAD_DIR`: Directory for uploaded videos
- `MAX_FILE_SIZE`: Maximum upload file size (default: 500MB)
- `ALLOWED_EXTENSIONS`: Allowed video file extensions
- `USB_SCAN_PATHS`: Drive letters to scan for USB videos

## File Structure

```
Karaoke/
├── api/
│   ├── config.php       # Configuration file
│   ├── upload.php       # Video upload handler
│   ├── scan_usb.php     # USB scanning handler
│   └── library.php      # Video library handler
├── css/
│   └── style.css        # Stylesheet
├── js/
│   └── main.js          # JavaScript functionality
├── uploads/             # Uploaded videos directory
├── index.php            # Main page
└── README.md            # This file
```

## Security Notes

- This is a basic implementation. For production use, add:
  - User authentication
  - File type validation on the client side
  - Rate limiting
  - CSRF protection
  - Input sanitization
  - Secure file storage

## Troubleshooting

### Upload fails
- Check PHP `upload_max_filesize` and `post_max_size` settings
- Ensure `uploads/` directory has write permissions

### USB scan finds no videos
- Ensure USB drive is properly connected
- Check that drive letters in `USB_SCAN_PATHS` match your system
- Videos must be in supported formats

### Video won't play
- Check browser supports the video format
- Ensure video file is not corrupted
- Try a different browser

## License

This project is open source and available for personal and commercial use.

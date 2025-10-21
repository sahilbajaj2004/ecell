const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create uploads directory if it doesn't exist
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Create subdirectories for different types
const subdirs = ['blogs', 'events', 'media/photos', 'media/videos'];
subdirs.forEach(dir => {
    const fullPath = path.join(uploadDir, dir);
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
    }
});

// Configure storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath = uploadDir;

        // Determine upload path based on the uploadType parameter
        const uploadType = req.body.uploadType || req.query.uploadType;

        if (uploadType === 'blog') {
            uploadPath = path.join(uploadDir, 'blogs');
        } else if (uploadType === 'event') {
            uploadPath = path.join(uploadDir, 'events');
        } else if (uploadType === 'media-photo') {
            uploadPath = path.join(uploadDir, 'media', 'photos');
        } else if (uploadType === 'media-video') {
            uploadPath = path.join(uploadDir, 'media', 'videos');
        }

        // Ensure directory exists
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }

        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        // Generate unique filename: timestamp-randomstring-originalname
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        const nameWithoutExt = path.basename(file.originalname, ext);
        cb(null, nameWithoutExt + '-' + uniqueSuffix + ext);
    }
});

// File filter for images and videos
const fileFilter = (req, file, cb) => {
    // Allowed file types
    const allowedImageTypes = /jpeg|jpg|png|gif|webp|svg/;
    const allowedVideoTypes = /mp4|avi|mov|wmv|flv|mkv|webm/;

    const extname = path.extname(file.originalname).toLowerCase();
    const mimetype = file.mimetype;

    // Check if it's an image
    if (allowedImageTypes.test(extname.substring(1)) && mimetype.startsWith('image/')) {
        return cb(null, true);
    }

    // Check if it's a video
    if (allowedVideoTypes.test(extname.substring(1)) && mimetype.startsWith('video/')) {
        return cb(null, true);
    }

    cb(new Error('Only image and video files are allowed! Supported formats: JPEG, JPG, PNG, GIF, WEBP, SVG, MP4, AVI, MOV, WMV, FLV, MKV, WEBM'));
};

// Create multer upload instance
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 100 * 1024 * 1024 // 100MB limit
    },
    fileFilter: fileFilter
});

module.exports = upload;

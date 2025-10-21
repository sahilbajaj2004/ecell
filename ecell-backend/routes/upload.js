const express = require('express');
const router = express.Router();
const upload = require('../config/upload');
const adminAuth = require('../middleware/adminAuth');
const path = require('path');
const fs = require('fs');

// Error handling middleware for multer
const handleMulterError = (err, req, res, next) => {
    if (err) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File size is too large. Maximum size is 100MB'
            });
        }
        if (err.message) {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }
        return res.status(500).json({
            success: false,
            message: 'An error occurred during file upload'
        });
    }
    next();
};

// Upload single file
router.post('/single', adminAuth, (req, res) => {
    upload.single('file')(req, res, (err) => {
        if (err) {
            return handleMulterError(err, req, res, () => { });
        }

        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: 'No file uploaded'
                });
            }

            // Get the relative path from uploads directory
            const uploadsIndex = req.file.path.indexOf('uploads');
            const relativePath = req.file.path.substring(uploadsIndex).replace(/\\/g, '/');
            const fileUrl = `/${relativePath}`;

            res.json({
                success: true,
                message: 'File uploaded successfully',
                file: {
                    filename: req.file.filename,
                    originalname: req.file.originalname,
                    mimetype: req.file.mimetype,
                    size: req.file.size,
                    url: fileUrl,
                    path: req.file.path
                }
            });
        } catch (error) {
            // Clean up uploaded file if there's an error
            if (req.file && req.file.path && fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    });
});

// Upload multiple files
router.post('/multiple', adminAuth, (req, res) => {
    upload.array('files', 10)(req, res, (err) => {
        if (err) {
            return handleMulterError(err, req, res, () => { });
        }

        try {
            if (!req.files || req.files.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'No files uploaded'
                });
            }

            const files = req.files.map(file => {
                // Get the relative path from uploads directory
                const uploadsIndex = file.path.indexOf('uploads');
                const relativePath = file.path.substring(uploadsIndex).replace(/\\/g, '/');
                const fileUrl = `/${relativePath}`;

                return {
                    filename: file.filename,
                    originalname: file.originalname,
                    mimetype: file.mimetype,
                    size: file.size,
                    url: fileUrl,
                    path: file.path
                };
            });

            res.json({
                success: true,
                message: 'Files uploaded successfully',
                files: files
            });
        } catch (error) {
            // Clean up uploaded files if there's an error
            if (req.files && req.files.length > 0) {
                req.files.forEach(file => {
                    if (file.path && fs.existsSync(file.path)) {
                        fs.unlinkSync(file.path);
                    }
                });
            }
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    });
});

// Delete file endpoint
router.delete('/delete', adminAuth, (req, res) => {
    try {
        const { fileUrl } = req.body;

        if (!fileUrl) {
            return res.status(400).json({
                success: false,
                message: 'File URL is required'
            });
        }

        // Extract file path from URL
        // fileUrl format: /uploads/blogs/filename.jpg
        const urlPath = fileUrl.replace(/^\//, ''); // Remove leading slash
        const filePath = path.join(__dirname, '..', urlPath);

        // Check if file exists
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }

        // Delete the file
        fs.unlinkSync(filePath);

        res.json({
            success: true,
            message: 'File deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;

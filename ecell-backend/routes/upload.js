const express = require('express');
const router = express.Router();
const upload = require('../config/upload');
const adminAuth = require('../middleware/adminAuth');
const path = require('path');

// Upload single file
router.post('/single', adminAuth, upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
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
        res.status(500).json({ message: error.message });
    }
});

// Upload multiple files
router.post('/multiple', adminAuth, upload.array('files', 10), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'No files uploaded' });
        }

        const files = req.files.map(file => ({
            filename: file.filename,
            originalname: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
            url: `/uploads/${file.filename}`,
            path: file.path
        }));

        res.json({
            success: true,
            message: 'Files uploaded successfully',
            files: files
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

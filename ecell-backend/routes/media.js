const express = require('express');
const Media = require('../models/Media');
const adminAuth = require('../middleware/adminAuth');
const { mediaValidation, validate } = require('../middleware/validation');

const router = express.Router();

// Get all media
router.get('/', async (req, res) => {
    try {
        const { type } = req.query;

        // Build query filter
        const filter = {};
        if (type && (type === 'photo' || type === 'video')) {
            filter.type = type;
        }

        const media = await Media.find(filter).sort({ createdAt: -1 });
        res.json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create media (admin only)
router.post('/', adminAuth, mediaValidation, validate, async (req, res) => {
    try {
        const { title, type, url, thumbnail, category } = req.body;
        const media = new Media({ title, type, url, thumbnail, category });
        await media.save();
        res.status(201).json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete media (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        await Media.findByIdAndDelete(req.params.id);
        res.json({ message: 'Media deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
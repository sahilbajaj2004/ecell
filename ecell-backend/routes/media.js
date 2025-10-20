const express = require('express');
const Media = require('../models/Media');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all media
router.get('/', async (req, res) => {
    try {
        const media = await Media.find().sort({ createdAt: -1 });
        res.json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create media (admin only)
router.post('/', auth, async (req, res) => {
    try {
        const { title, type, url, category } = req.body;
        const media = new Media({ title, type, url, category });
        await media.save();
        res.status(201).json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete media (admin only)
router.delete('/:id', auth, async (req, res) => {
    try {
        await Media.findByIdAndDelete(req.params.id);
        res.json({ message: 'Media deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
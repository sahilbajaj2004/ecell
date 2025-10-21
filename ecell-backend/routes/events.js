const express = require('express');
const Event = require('../models/Event');
const adminAuth = require('../middleware/adminAuth');
const { eventValidation, validate } = require('../middleware/validation');

const router = express.Router();

// Get all events
router.get('/', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single event
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create event (admin only)
router.post('/', adminAuth, eventValidation, validate, async (req, res) => {
    try {
        const { title, description, date, location, image, registrationLink } = req.body;
        const event = new Event({ title, description, date, location, image, registrationLink });
        await event.save();
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update event (admin only)
router.put('/:id', adminAuth, eventValidation, validate, async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete event (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: 'Event deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
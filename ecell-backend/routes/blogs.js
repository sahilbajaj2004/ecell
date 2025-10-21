const express = require('express');
const Blog = require('../models/Blog');
const adminAuth = require('../middleware/adminAuth');
const { blogValidation, validate } = require('../middleware/validation');

const router = express.Router();

// Get all blogs
router.get('/', async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single blog
router.get('/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ message: 'Blog not found' });
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create blog (admin only)
router.post('/', adminAuth, blogValidation, validate, async (req, res) => {
    try {
        const { title, content, author, image, tags } = req.body;
        const blog = new Blog({ title, content, author, image, tags });
        await blog.save();
        res.status(201).json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update blog (admin only)
router.put('/:id', adminAuth, blogValidation, validate, async (req, res) => {
    try {
        const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete blog (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        await Blog.findByIdAndDelete(req.params.id);
        res.json({ message: 'Blog deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
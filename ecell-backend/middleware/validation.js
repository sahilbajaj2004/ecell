const { body, validationResult } = require('express-validator');

// Validation middleware wrapper
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: 'Validation error',
            errors: errors.array()
        });
    }
    next();
};

// Blog validation rules
const blogValidation = [
    body('title').trim().notEmpty().withMessage('Title is required')
        .isLength({ min: 3, max: 200 }).withMessage('Title must be 3-200 characters'),
    body('content').trim().notEmpty().withMessage('Content is required')
        .isLength({ min: 10 }).withMessage('Content must be at least 10 characters'),
    body('author').trim().notEmpty().withMessage('Author is required')
        .isLength({ min: 2, max: 100 }).withMessage('Author name must be 2-100 characters'),
    body('image').optional({ checkFalsy: true })
        .custom((value) => {
            if (!value) return true; // Allow empty/undefined
            // Allow both full URLs and relative paths
            const urlPattern = /^(https?:\/\/|\/)/;
            if (!urlPattern.test(value)) {
                throw new Error('Image must be a valid URL or path');
            }
            return true;
        }),
    body('tags').optional().custom((value) => {
        if (!value) return true; // Allow empty
        if (!Array.isArray(value)) {
            throw new Error('Tags must be an array');
        }
        return true;
    }),
];

// Event validation rules
const eventValidation = [
    body('title').trim().notEmpty().withMessage('Title is required')
        .isLength({ min: 3, max: 200 }).withMessage('Title must be 3-200 characters'),
    body('description').trim().notEmpty().withMessage('Description is required')
        .isLength({ min: 10, max: 5000 }).withMessage('Description must be 10-5000 characters'),
    body('date').notEmpty().withMessage('Date is required')
        .isISO8601().withMessage('Date must be a valid date'),
    body('location').trim().notEmpty().withMessage('Location is required')
        .isLength({ min: 2, max: 200 }).withMessage('Location must be 2-200 characters'),
    body('image').optional({ checkFalsy: true })
        .custom((value) => {
            if (!value) return true;
            const urlPattern = /^(https?:\/\/|\/)/;
            if (!urlPattern.test(value)) {
                throw new Error('Image must be a valid URL or path');
            }
            return true;
        }),
    body('registrationLink').optional({ checkFalsy: true })
        .custom((value) => {
            if (!value) return true;
            const urlPattern = /^https?:\/\//;
            if (!urlPattern.test(value)) {
                throw new Error('Registration link must be a valid URL');
            }
            return true;
        }),
];

// Media validation rules
const mediaValidation = [
    body('title').trim().notEmpty().withMessage('Title is required')
        .isLength({ min: 3, max: 200 }).withMessage('Title must be 3-200 characters'),
    body('type').notEmpty().withMessage('Type is required')
        .isIn(['photo', 'video']).withMessage('Type must be either "photo" or "video"'),
    body('url').notEmpty().withMessage('URL is required')
        .custom((value) => {
            // Allow both full URLs and relative paths
            const urlPattern = /^(https?:\/\/|\/)/;
            if (!urlPattern.test(value)) {
                throw new Error('URL must be a valid URL or path');
            }
            return true;
        }),
    body('thumbnail').optional({ checkFalsy: true })
        .custom((value) => {
            if (!value) return true;
            const urlPattern = /^(https?:\/\/|\/)/;
            if (!urlPattern.test(value)) {
                throw new Error('Thumbnail must be a valid URL or path');
            }
            return true;
        }),
    body('category').optional().isString().withMessage('Category must be a string'),
];

// Auth validation rules
const registerValidation = [
    body('name').trim().notEmpty().withMessage('Name is required')
        .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('email').trim().notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Email must be valid')
        .normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required')
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .withMessage('Password must contain uppercase, lowercase, number and special character'),
];

const loginValidation = [
    body('email').trim().notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Email must be valid')
        .normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required'),
];

module.exports = {
    validate,
    blogValidation,
    eventValidation,
    mediaValidation,
    registerValidation,
    loginValidation,
};

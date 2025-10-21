const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const { initializeDefaultAdmin } = require('./config/defaultAdmin');

dotenv.config();

const app = express();
const server = http.createServer(app);

// CORS configuration
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:3000";

const io = socketIo(server, {
    cors: {
        origin: corsOrigin,
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Middleware
app.use(cors({
    origin: corsOrigin,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log('✅ MongoDB connected');
        // Initialize default admin account
        await initializeDefaultAdmin();
    })
    .catch(err => console.log('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/blogs', require('./routes/blogs'));
app.use('/api/events', require('./routes/events'));
app.use('/api/media', require('./routes/media'));
app.use('/api/upload', require('./routes/upload'));

// Socket.io Events
io.on('connection', (socket) => {
    console.log('New client connected');

    socket.on('blog-updated', (data) => {
        io.emit('blog-updated', data);
    });

    socket.on('event-updated', (data) => {
        io.emit('event-updated', data);
    });

    socket.on('media-updated', (data) => {
        io.emit('media-updated', data);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
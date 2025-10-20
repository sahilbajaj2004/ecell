# E-Cell Website - Quick Start Guide

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

---

## Environment Setup

### Backend Environment Variables

Create a `.env` file in `ecell-backend/` directory:

```env
MONGODB_URI=mongodb://localhost:27017/ecell
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
```

---

## Installation & Running

### 1. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if installed as service)
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 2. Start Backend Server

```bash
cd ecell-backend
npm install
npm start
```

Backend will run on: `http://localhost:5000`

### 3. Start Frontend Development Server

Open a new terminal:

```bash
cd ecell-frontend
npm install
npm run dev
```

Frontend will run on: `http://localhost:3000`

---

## Access the Application

### Public Pages

- **Home**: `http://localhost:3000/`
- **About**: `http://localhost:3000/about`
- **Blogs**: `http://localhost:3000/blogs`
- **Events**: `http://localhost:3000/events`
- **Photos**: `http://localhost:3000/photos`
- **Videos**: `http://localhost:3000/videos`

### Admin Panel

- **Login**: `http://localhost:3000/admin/login`
- **Register**: `http://localhost:3000/admin/register`
- **Dashboard**: `http://localhost:3000/admin/dashboard`
- **Manage Blogs**: `http://localhost:3000/admin/blogs`
- **Manage Events**: `http://localhost:3000/admin/events`
- **Manage Media**: `http://localhost:3000/admin/media`

---

## Default Admin Credentials

If you need to create an admin account:

1. Go to `http://localhost:3000/admin/register`
2. Fill in the registration form
3. Login with your credentials

---

## Features

### Public Website

✅ Modern responsive design
✅ Event listings with real-time updates
✅ Blog posts with rich content
✅ Photo and video galleries
✅ About page with team information

### Admin Panel

✅ Secure authentication with JWT
✅ Dashboard with statistics
✅ CRUD operations for blogs
✅ CRUD operations for events
✅ Media management (photos & videos)
✅ Real-time updates via Socket.IO

---

## Tech Stack

### Frontend

- **Framework**: Next.js 15 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with Lucide icons
- **Real-time**: Socket.IO Client

### Backend

- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time**: Socket.IO
- **Middleware**: CORS, Body Parser

---

## Project Structure

```
ecell/
├── ecell-backend/
│   ├── config/          # Configuration files
│   ├── middleware/      # Auth middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Main server file
│   └── package.json
│
├── ecell-frontend/
│   ├── app/             # Next.js app directory
│   │   ├── admin/       # Admin panel pages
│   │   ├── blogs/       # Blog pages
│   │   ├── events/      # Event pages
│   │   ├── photos/      # Photo gallery
│   │   ├── videos/      # Video gallery
│   │   ├── about/       # About page
│   │   ├── layout.tsx   # Root layout
│   │   ├── page.tsx     # Home page
│   │   └── globals.css  # Global styles
│   ├── components/      # Reusable components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions
│   ├── public/          # Static assets
│   └── package.json
│
├── FIXES_SUMMARY.md     # Detailed fix documentation
└── README.md           # This file
```

---

## Common Issues & Solutions

### Issue: MongoDB Connection Error

**Solution**: Ensure MongoDB is running and the connection string in `.env` is correct.

### Issue: Port Already in Use

**Solution**: Kill the process using the port or change the port in `.env`:

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

### Issue: Images Not Loading

**Solution**: Ensure image URLs are valid and accessible. The app supports both HTTP and HTTPS images.

### Issue: Real-time Updates Not Working

**Solution**: Check that both frontend and backend Socket.IO connections are established. Check browser console for errors.

---

## Development Tips

### Hot Reload

- Frontend has automatic hot reload
- Backend requires manual restart after code changes (or use `nodemon`)

### Install Nodemon for Backend (Optional)

```bash
cd ecell-backend
npm install -D nodemon
```

Update `package.json`:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

Then run: `npm run dev`

---

## Production Deployment

### Frontend (Vercel/Netlify)

```bash
cd ecell-frontend
npm run build
npm start
```

### Backend (Heroku/Railway/DigitalOcean)

1. Set environment variables in your hosting platform
2. Deploy the `ecell-backend` directory
3. Update frontend API URLs to production backend URL

---

## Support

For issues or questions:

1. Check `FIXES_SUMMARY.md` for detailed technical information
2. Review the code comments
3. Check browser console for errors
4. Verify backend logs for API issues

---

## License

This project is for educational purposes.

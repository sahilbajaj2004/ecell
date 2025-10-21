# 🚀 E-Cell Website

A modern, full-stack web application for managing entrepreneurship cell activities, events, blogs, and media content. Built with Next.js 15, Express.js, and MongoDB, featuring real-time updates and a comprehensive admin panel.

## ✨ Features

### 🌐 Public Website

- **Interactive Homepage** with animated hero section and featured content
- **Event Management** with real-time updates and detailed event pages
- **Blog System** with rich content support and dynamic search
- **Media Galleries** for photos and videos with lightbox view
- **Responsive Design** with smooth animations and modern UI
- **Real-time Updates** via Socket.IO for instant content synchronization

### 🔐 Admin Panel

- **Secure Authentication** with JWT-based login system
- **Dashboard** with real-time statistics and analytics
- **Content Management** for blogs, events, and media
- **File Upload System** with drag-and-drop support
- **Admin Settings** for profile and configuration management
- **Real-time Notifications** for content updates

## 🛠️ Tech Stack

### Frontend

- **Next.js 15** - React framework with App Router
- **React 19** - Latest React features
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling with custom animations
- **Lucide Icons** - Beautiful icon library
- **Socket.IO Client** - Real-time communication

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication and authorization
- **Socket.IO** - Real-time event handling
- **Multer** - File upload middleware

---

## 📋 Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB (v5.0 or higher)
- npm or yarn package manager
- Git for version control

---

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ecell.git
cd ecell
```

### 2. Environment Setup

#### Backend Environment Variables

Create a `.env` file in `ecell-backend/` directory:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/ecell

# Server Configuration
PORT=5000
NODE_ENV=development

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# File Upload (Optional)
MAX_FILE_SIZE=10485760  # 10MB in bytes
```

#### Frontend Configuration (Optional)

Create a `.env.local` file in `ecell-frontend/` directory if needed:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

---

## 💻 Installation & Running

### Step 1: Start MongoDB

Ensure MongoDB is running on your system:

```bash
# Windows (if installed as service)
net start MongoDB

# macOS/Linux
sudo systemctl start mongod

# Or using MongoDB Community Edition
mongod --dbpath /path/to/your/data/directory
```

### Step 2: Install Backend Dependencies

```bash
cd ecell-backend
npm install
```

### Step 3: Start Backend Server

```bash
npm start
```

✅ Backend will run on: `http://localhost:5000`

### Step 4: Install Frontend Dependencies

Open a new terminal window:

```bash
cd ecell-frontend
npm install
```

### Step 5: Start Frontend Development Server

```bash
npm run dev
```

✅ Frontend will run on: `http://localhost:3000`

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

## 🎨 Design Features

### Animations & Interactions

- ✨ **Floating Background Elements** - Animated blobs in hero sections
- 🎭 **Fade-in Animations** - Smooth content appearance
- 📊 **Staggered Delays** - Sequential element animations
- 🎯 **Scale & Slide Effects** - Interactive card animations
- 🖼️ **Image Zoom** - Hover effects on images
- 💫 **Shimmer Loading** - Elegant loading states
- 🔘 **Button Ripples** - Interactive button effects
- 🔗 **Link Underlines** - Animated link indicators
- 🎪 **Card Hover** - Elevated shadow effects
- 🌊 **Smooth Transitions** - Fluid page interactions



## 📁 Project Structure

```
ecell/
├── ecell-backend/
│   ├── config/
│   │   ├── defaultAdmin.js      # Default admin setup
│   │   └── upload.js            # File upload configuration
│   ├── middleware/
│   │   ├── adminAuth.js         # Admin authentication
│   │   ├── auth.js              # User authentication
│   │   └── validation.js        # Input validation
│   ├── models/
│   │   ├── Blog.js              # Blog schema
│   │   ├── Event.js             # Event schema
│   │   ├── Media.js             # Media schema
│   │   └── User.js              # User schema
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── blogs.js             # Blog CRUD routes
│   │   ├── events.js            # Event CRUD routes
│   │   ├── media.js             # Media CRUD routes
│   │   └── upload.js            # File upload routes
│   ├── scripts/
│   │   ├── seedData.js          # Database seeding
│   │   ├── testEndpoints.js     # API testing
│   │   └── testUpload.js        # Upload testing
│   ├── uploads/                 # Uploaded files storage
│   │   ├── blogs/
│   │   ├── events/
│   │   └── media/
│   │       ├── photos/
│   │       └── videos/
│   ├── server.js                # Main server file
│   └── package.json
│
├── ecell-frontend/
│   ├── app/
│   │   ├── admin/               # Admin panel
│   │   │   ├── blogs/           # Blog management
│   │   │   ├── dashboard/       # Admin dashboard
│   │   │   ├── events/          # Event management
│   │   │   ├── login/           # Admin login
│   │   │   ├── media/           # Media management
│   │   │   ├── register/        # Admin registration
│   │   │   ├── settings/        # Admin settings
│   │   │   └── layout.tsx       # Admin layout
│   │   ├── blogs/               # Blog pages
│   │   │   ├── [id]/            # Dynamic blog detail
│   │   │   ├── page.tsx         # Blog listing
│   │   │   └── loading.tsx      # Loading state
│   │   ├── events/              # Event pages
│   │   │   ├── [id]/            # Dynamic event detail
│   │   │   └── page.tsx         # Event listing
│   │   ├── photos/              # Photo gallery
│   │   │   └── page.tsx
│   │   ├── videos/              # Video gallery
│   │   │   └── page.tsx
│   │   ├── about/               # About page
│   │   │   └── page.tsx
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Homepage
│   │   └── globals.css          # Global styles & animations
│   ├── components/
│   │   ├── admin/               # Admin components
│   │   │   ├── header.tsx
│   │   │   └── sidebar.tsx
│   │   ├── ui/                  # UI components library
│   │   ├── conditional-layout.tsx
│   │   ├── FileUpload.tsx       # File upload component
│   │   ├── footer.tsx           # Site footer
│   │   ├── navigation.tsx       # Site navigation
│   │   └── theme-provider.tsx   # Theme context
│   ├── hooks/
│   │   ├── use-mobile.ts        # Mobile detection hook
│   │   ├── use-toast.ts         # Toast notifications
│   │   ├── useAuth.ts           # Authentication hook
│   │   └── useSocket.ts         # Socket.IO hook
│   ├── lib/
│   │   ├── config.ts            # App configuration
│   │   └── utils.ts             # Utility functions
│   ├── types/
│   │   └── css.d.ts             # TypeScript definitions
│   ├── public/                  # Static assets
│   ├── next.config.ts           # Next.js configuration
│   ├── tailwind.config.ts       # Tailwind configuration
│   ├── tsconfig.json            # TypeScript configuration
│   └── package.json
│
├── ADMIN_SECURITY_UPDATE.md     # Security documentation
├── COMPLETE_FIX_SUMMARY.md      # Complete fix history
├── MEDIA_SEPARATION_UPDATE.md   # Media system docs
├── UPLOAD_FIX_SUMMARY.md        # Upload system docs
├── UPLOAD_SYSTEM_GUIDE.md       # Upload guide
├── YOUR_ADMIN_LOGIN.md          # Admin access guide
└── README.md                    # This file
```

---

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new admin
- `POST /api/auth/login` - Admin login
- `GET /api/auth/profile` - Get current user profile

### Blogs

- `GET /api/blogs` - Get all blogs
- `GET /api/blogs/:id` - Get single blog
- `POST /api/blogs` - Create blog (Admin)
- `PUT /api/blogs/:id` - Update blog (Admin)
- `DELETE /api/blogs/:id` - Delete blog (Admin)

### Events

- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Admin)
- `PUT /api/events/:id` - Update event (Admin)
- `DELETE /api/events/:id` - Delete event (Admin)

### Media

- `GET /api/media` - Get all media (filter by type)
- `GET /api/media/:id` - Get single media
- `POST /api/media` - Upload media (Admin)
- `DELETE /api/media/:id` - Delete media (Admin)

### Upload

- `POST /api/upload` - Upload file (blogs, events, media)

---

## 🎯 Key Features Implementation

### Real-time Updates

The application uses Socket.IO for real-time synchronization:

- Blog creation/updates/deletion
- Event creation/updates/deletion
- Media uploads/deletion
- Dashboard statistics

### File Upload System

- **Drag & Drop** interface with preview
- **Multiple file types** supported (images, videos)
- **Category-based storage** (blogs, events, media)
- **File validation** and size limits
- **Automatic cleanup** on content deletion

### Authentication & Authorization

- **JWT-based** authentication
- **Protected routes** for admin panel
- **Middleware** for request validation
- **Secure password** hashing with bcrypt

### Responsive Design

- **Mobile-first** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly** interactions
- **Optimized** for all screen sizes

---

## 🐛 Troubleshooting

### MongoDB Connection Error

**Symptom**: `MongooseError: Connection failed`

**Solutions**:

1. Ensure MongoDB is running: `mongod --version`
2. Check connection string in `.env`
3. Verify MongoDB service is started
4. Check firewall settings

### Port Already in Use

**Symptom**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions**:

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Or change port in .env file
PORT=5001
```

### Images Not Loading

**Symptom**: Broken image icons or 404 errors

**Solutions**:

1. Check image URLs are correct
2. Verify `uploads/` directory exists
3. Check file permissions
4. Ensure backend serves static files correctly
5. Check CORS settings

### Real-time Updates Not Working

**Symptom**: Content doesn't update automatically

**Solutions**:

1. Check browser console for Socket.IO errors
2. Verify backend Socket.IO is running
3. Check CORS configuration
4. Ensure both frontend and backend are on same network
5. Try clearing browser cache

### Build Errors

**Symptom**: `npm run build` fails

**Solutions**:

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Frontend specific
cd ecell-frontend
rm -rf .next
npm run build
```

### TypeScript Errors

**Symptom**: Type checking errors during build

**Solutions**:

1. Check `tsconfig.json` configuration
2. Ensure all type definitions are installed
3. Run `npm install @types/node @types/react`
4. Clear TypeScript cache: `rm -rf .next`

---

## 💡 Development Tips

### Hot Reload

- **Frontend**: Automatic hot reload with Fast Refresh
- **Backend**: Manual restart required (or use nodemon)

### Install Nodemon for Backend (Recommended)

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

### Useful Commands

```bash
# Check for TypeScript errors
cd ecell-frontend
npm run build

# Format code (if prettier is set up)
npm run format

# Lint code
npm run lint

# Clear Next.js cache
rm -rf .next

# Seed database with sample data
cd ecell-backend
node scripts/seedData.js

# Test API endpoints
node scripts/testEndpoints.js
```

### VS Code Extensions (Recommended)

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- MongoDB for VS Code
- Thunder Client (API testing)

---

## 🚀 Production Deployment

### Frontend (Vercel - Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Configure environment variables:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-url.com
   NEXT_PUBLIC_SOCKET_URL=https://your-backend-url.com
   ```
4. Deploy

**Or build manually:**

```bash
cd ecell-frontend
npm run build
npm start
```

### Backend (Railway/Render - Recommended)

1. Push your code to GitHub
2. Create new project on [Railway](https://railway.app) or [Render](https://render.com)
3. Add MongoDB database service
4. Configure environment variables:
   ```env
   MONGODB_URI=your_production_mongodb_uri
   JWT_SECRET=your_production_jwt_secret
   PORT=5000
   NODE_ENV=production
   ```
5. Deploy

### MongoDB Atlas (Cloud Database)

1. Create account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Whitelist IP addresses or use `0.0.0.0/0` for all IPs
5. Update `MONGODB_URI` in your production environment

### Important Production Checklist

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Set `NODE_ENV=production`
- [ ] Update CORS origins to your production domains
- [ ] Enable HTTPS
- [ ] Set up proper MongoDB backups
- [ ] Configure file upload size limits
- [ ] Set up error monitoring (e.g., Sentry)
- [ ] Enable rate limiting
- [ ] Update frontend API URLs

---

## 📚 Documentation

For more detailed information, check these files:

- **ADMIN_SECURITY_UPDATE.md** - Security features and admin system
- **COMPLETE_FIX_SUMMARY.md** - Complete history of fixes and updates
- **MEDIA_SEPARATION_UPDATE.md** - Media management system details
- **UPLOAD_FIX_SUMMARY.md** - File upload system implementation
- **UPLOAD_SYSTEM_GUIDE.md** - Guide for using the upload system
- **YOUR_ADMIN_LOGIN.md** - Admin access and credentials guide

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Coding Standards

- Use TypeScript for type safety
- Follow React best practices
- Use meaningful variable and function names
- Comment complex logic
- Keep components small and focused
- Write reusable code

---

## 📝 Support & Contact

For issues, questions, or suggestions:

1. Check the troubleshooting section above
2. Review documentation files in the repository
3. Check browser console and backend logs for errors
4. Open an issue on GitHub
5. Contact the development team

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components inspired by [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ by the E-Cell Development Team**

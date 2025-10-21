# 🚀 Quick Setup Guide

## Backend Setup

### 1. Install Dependencies

```bash
cd ecell-backend
npm install
```

### 2. Create Environment File

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 3. Configure Environment Variables

Edit `.env` and update:

```env
# Generate a strong JWT secret using:
# node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your_generated_secret_here

# Update with your MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/ecell

# Other settings
PORT=5000
ALLOW_REGISTRATION=false
CORS_ORIGIN=http://localhost:3000
```

### 4. Start Backend Server

```bash
npm run dev
```

The server will create a default admin account on first run:

- **Email**: admin@ecell.com
- **Password**: ECell@Admin2025!

⚠️ **Important**: Change this password after first login!

---

## Frontend Setup

### 1. Install Dependencies

```bash
cd ecell-frontend
npm install
```

### 2. Environment Variables

The `.env.local` file already exists with:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

Update these if your backend runs on a different port.

### 3. Start Frontend

```bash
npm run dev
```

Visit: http://localhost:3000

---

## 🔐 Admin Access

1. Navigate to: http://localhost:3000/admin/login
2. Use the default credentials (see backend setup)
3. After login, you can:
   - Create/edit/delete blogs
   - Create/edit/delete events
   - Upload/delete media

---

## 📝 What Was Fixed

All critical security issues have been resolved:

- ✅ Role-based authentication
- ✅ Input validation on all endpoints
- ✅ Rate limiting on login (5 attempts per 15 min)
- ✅ Environment variable configuration
- ✅ Secure CORS setup
- ✅ Database indexes for performance
- ✅ Body size limits (10MB)
- ✅ Removed hardcoded credentials from UI

See `SECURITY_FIXES_APPLIED.md` for detailed changes.

---

## 🛠️ Development

### Backend Commands

- `npm run dev` - Start with nodemon (auto-reload)
- `npm start` - Start in production mode

### Frontend Commands

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server

---

## ⚠️ Important Security Notes

1. **Never commit `.env` files** - Already in `.gitignore`
2. **Change default admin password** immediately after first login
3. **Use strong JWT secret** in production (64+ characters)
4. **Keep registration disabled** unless you need multiple admins
5. **Update CORS_ORIGIN** in production to your actual domain

---

## 📞 Troubleshooting

### MongoDB Connection Error

Ensure MongoDB is running:

```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongodb
```

### Port Already in Use

Change the `PORT` in backend `.env` file.

### CORS Errors

Verify `CORS_ORIGIN` in backend `.env` matches your frontend URL.

---

**Happy Coding! 🎉**

# 🔑 YOUR ADMIN CREDENTIALS

## ✅ Current Admin Login Details

```
📧 Email:    admin@ecell.com
🔑 Password: ECell@Admin2025!
```

## 🌐 Where to Login

**Admin Login Page:** http://localhost:3001/admin/login

(Note: Your frontend is running on port 3001, not 3000)

## 🚀 Quick Login Steps

1. Open browser and go to: http://localhost:3001/admin/login
2. Enter email: `admin@ecell.com`
3. Enter password: `ECell@Admin2025!`
4. Click "Login"
5. You'll be redirected to the admin dashboard

## 📁 Where This Information Is Stored

1. **Backend Configuration:**

   - File: `ecell-backend/config/defaultAdmin.js`
   - This file contains the default admin credentials

2. **Documentation:**
   - `ADMIN_CREDENTIALS.md` - Quick reference
   - `ADMIN_SECURITY.md` - Detailed security information
   - `ADMIN_CAPABILITIES.md` - What you can do in admin panel
   - `ADMIN_PANEL_TEST.md` - Testing guide

## 🔄 What You Can Do After Login

Once logged in, you can manage:

✅ **Blogs** - Create, Edit, Delete blog posts
✅ **Events** - Create, Edit, Delete events  
✅ **Media** - Upload and Delete photos/videos
✅ **Dashboard** - View statistics

## ⚠️ Important Notes

- This admin account is created automatically when the backend starts
- The password is stored securely (hashed with bcrypt)
- You should change this password after first login for production use
- All 3 sample blogs, 3 events, 6 photos, and 4 videos are already added

## 🔐 Security Features

- ✅ Password is hashed (not stored in plain text)
- ✅ JWT token expires in 24 hours
- ✅ Only admin role can access admin panel
- ✅ Registration is disabled for security

---

**Remember:**

- Email: `admin@ecell.com`
- Password: `ECell@Admin2025!`
- URL: http://localhost:3001/admin/login

# E-Cell Admin Security Configuration

## 🔐 Secure Admin Access Setup

### Default Admin Credentials

The system is now configured with a secure, fixed admin account:

- **Email:** `admin@ecell.com`
- **Password:** `ECell@Admin2025!`
- **Role:** Admin

### Security Features Implemented

#### 1. **Automatic Admin Initialization**

- Default admin account is created automatically on first server start
- If admin already exists, it won't create duplicates
- Location: `config/defaultAdmin.js`

#### 2. **Registration Disabled**

- Public registration is now disabled by default
- Only the default admin account can log in
- Can be re-enabled by setting `ALLOW_REGISTRATION=true` in `.env`

#### 3. **Enhanced Login Security**

- Only users with `admin` role can log in
- Generic error messages (doesn't reveal if email exists)
- Token expires in 24 hours (instead of 7 days)
- Password is hashed using bcrypt with salt rounds of 10

#### 4. **Protected Routes**

- All admin routes require authentication
- Login and register pages are public (but registration is disabled)
- Invalid tokens redirect to login page

### Environment Variables

Add to your `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecell
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
ALLOW_REGISTRATION=false  # Disable public registration
```

### How to Use

#### 1. Start the Backend Server

```bash
cd ecell-backend
npm run dev
```

On first start, you'll see:

```
✅ MongoDB connected
✅ Default admin created successfully
📧 Email: admin@ecell.com
🔑 Password: ECell@Admin2025!
⚠️  Please change this password after first login!
```

#### 2. Login to Admin Panel

1. Go to `http://localhost:3000/admin/login`
2. Use the credentials shown on the login page:
   - Email: `admin@ecell.com`
   - Password: `ECell@Admin2025!`
3. You'll be redirected to the admin dashboard

### Changing Admin Password

To change the admin password, you have two options:

#### Option 1: Update via Database

```javascript
// Connect to MongoDB and update the user
const User = require("./models/User");
const bcrypt = require("bcryptjs");

// Find and update admin
const admin = await User.findOne({ email: "admin@ecell.com" });
admin.password = "YourNewSecurePassword123!";
await admin.save(); // Password will be automatically hashed
```

#### Option 2: Update Default Credentials

Edit `config/defaultAdmin.js` and change:

```javascript
const DEFAULT_ADMIN = {
  name: "E-Cell Admin",
  email: "admin@ecell.com",
  password: "YourNewPassword123!", // Change this
  role: "admin",
};
```

Then delete the existing admin from database and restart server.

### Security Best Practices

#### ✅ Implemented

- [x] Strong default password with special characters
- [x] Password hashing with bcrypt
- [x] JWT token authentication
- [x] Token expiration (24 hours)
- [x] Registration disabled by default
- [x] Admin role verification
- [x] Protected routes
- [x] Generic error messages

#### 🔒 Additional Recommendations

- [ ] Change default password after first login
- [ ] Use HTTPS in production
- [ ] Set secure JWT_SECRET (use a random string generator)
- [ ] Enable rate limiting for login attempts
- [ ] Add 2FA (Two-Factor Authentication) for production
- [ ] Regular security audits
- [ ] Keep dependencies updated

### Adding Additional Admins

If you need to add more admin accounts:

1. Enable registration temporarily:

   ```env
   ALLOW_REGISTRATION=true
   ```

2. Register the new admin at `/admin/register`

3. Disable registration again:
   ```env
   ALLOW_REGISTRATION=false
   ```

Alternatively, add directly to the database:

```javascript
const User = require("./models/User");

const newAdmin = new User({
  name: "Admin Name",
  email: "newadmin@ecell.com",
  password: "SecurePassword123!",
  role: "admin",
});

await newAdmin.save();
```

### Troubleshooting

#### Problem: Can't login with default credentials

**Solution:**

1. Check if MongoDB is running
2. Verify the admin was created (check server logs)
3. Try resetting the database:
   ```bash
   mongo ecell --eval "db.users.deleteMany({})"
   ```
4. Restart the server to recreate the admin

#### Problem: "Registration is disabled" error

**Solution:**

- This is expected behavior for security
- Use the default credentials to login
- To enable registration, set `ALLOW_REGISTRATION=true` in `.env`

#### Problem: Token expired

**Solution:**

- Tokens expire after 24 hours
- Simply login again with your credentials

### Files Modified

1. **Backend:**

   - `config/defaultAdmin.js` - Default admin configuration
   - `server.js` - Initialize admin on startup
   - `routes/auth.js` - Enhanced security, disabled registration
   - `.env` - Added ALLOW_REGISTRATION flag

2. **Frontend:**
   - `app/admin/login/page.tsx` - Shows default credentials
   - `app/admin/layout.tsx` - Public pages bypass authentication

### Production Deployment

Before deploying to production:

1. **Change the default password**
2. **Use a strong JWT_SECRET**
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
3. **Enable HTTPS**
4. **Set NODE_ENV=production**
5. **Use environment-specific credentials**
6. **Never commit `.env` file to git**

### Support

For any security concerns or questions:

- Review the code in `config/defaultAdmin.js`
- Check server logs for authentication issues
- Ensure MongoDB is running and accessible

---

**Last Updated:** October 20, 2025
**Version:** 1.0.0
**Security Level:** Enhanced with Fixed Admin Credentials

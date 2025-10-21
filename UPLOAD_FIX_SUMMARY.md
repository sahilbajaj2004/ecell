# Upload System - Quick Start Guide

## 🎯 What Was Fixed

### Backend Fixes

1. ✅ **Improved error handling** - Multer errors are now properly caught and reported
2. ✅ **Fixed file path generation** - Consistent URL paths for all uploaded files
3. ✅ **Added file deletion endpoint** - Admin can now delete uploaded files
4. ✅ **Enhanced CORS configuration** - Proper headers for file uploads
5. ✅ **Added SVG support** - SVG images now accepted
6. ✅ **Automatic file cleanup** - Failed uploads are automatically cleaned up
7. ✅ **Better error messages** - More descriptive error messages

### Frontend Fixes

1. ✅ **Dynamic API URL** - Uses environment variable instead of hardcoded localhost
2. ✅ **Next.js Image optimization** - Replaced `<img>` with Next.js `<Image>` component
3. ✅ **Proper URL construction** - Correctly builds file URLs from API response
4. ✅ **Better error display** - Shows detailed error messages to users

## 🚀 How to Test

### 1. Start the Backend

```powershell
cd ecell-backend
npm install  # If not already installed
npm start
```

The backend should be running on `http://localhost:5000`

### 2. Start the Frontend

```powershell
cd ecell-frontend
npm install  # If not already installed
npm run dev
```

The frontend should be running on `http://localhost:3000`

### 3. Login as Admin

1. Go to `http://localhost:3000/admin/login`
2. Use credentials from `YOUR_ADMIN_LOGIN.md`

### 4. Test File Upload

#### Option A: Test via Admin Interface

1. Navigate to any admin section (Blogs, Events, or Media)
2. Click "Create New" or "Add"
3. Look for the file upload area
4. Try uploading an image or video
5. Check that:
   - ✅ Preview appears
   - ✅ File uploads successfully
   - ✅ No errors in console
   - ✅ File URL is correct

#### Option B: Test via Script

```powershell
cd ecell-backend
node scripts/testUpload.js
```

This will automatically test:

- Login
- File upload
- File serving
- File deletion

### 5. Verify Upload

Check that files are saved in the correct directories:

```
ecell-backend/uploads/
├── blogs/           # Blog images
├── events/          # Event images
└── media/
    ├── photos/      # Gallery photos
    └── videos/      # Gallery videos
```

## 📝 Example Usage in Admin Pages

### Creating a Blog with Image

```tsx
// In admin/blogs/new/page.tsx
import FileUpload from "@/components/FileUpload";

<FileUpload
  type="image"
  uploadType="blog"
  label="Blog Image"
  onUploadComplete={(url) => setFormData({ ...formData, image: url })}
  currentFile={formData.image}
/>;
```

### Creating an Event with Image

```tsx
// In admin/events/new/page.tsx
<FileUpload
  type="image"
  uploadType="event"
  label="Event Banner"
  onUploadComplete={(url) => setFormData({ ...formData, image: url })}
  currentFile={formData.image}
/>
```

### Adding Media (Photo or Video)

```tsx
// In admin/media/page.tsx
<FileUpload
  type="image"
  uploadType="media-photo"
  label="Upload Photo"
  onUploadComplete={(url) => setMediaUrl(url)}
/>

// OR

<FileUpload
  type="video"
  uploadType="media-video"
  label="Upload Video"
  onUploadComplete={(url) => setMediaUrl(url)}
/>
```

## 🔧 Configuration

### Environment Variables

Create `.env` file in `ecell-backend/`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:3000
```

Create `.env.local` file in `ecell-frontend/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

## 🐛 Troubleshooting

### Problem: Upload fails with "Access denied"

**Solution:** Make sure you're logged in as admin and the token is valid

### Problem: File uploads but can't be displayed

**Solution:** Check that the backend is serving files from `/uploads` correctly

### Problem: CORS error in browser console

**Solution:** Ensure `CORS_ORIGIN` in backend matches your frontend URL

### Problem: File too large error

**Solution:** Default limit is 100MB. Files larger than this will be rejected

### Problem: Image doesn't show in preview

**Solution:**

- Check browser console for errors
- Verify the file URL is correct
- Ensure Next.js image domain is configured in `next.config.ts`

## 📊 Supported File Types

### Images

- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WEBP (.webp)
- SVG (.svg)

### Videos

- MP4 (.mp4)
- AVI (.avi)
- MOV (.mov)
- WMV (.wmv)
- FLV (.flv)
- MKV (.mkv)
- WEBM (.webm)

## 🎨 Upload Component Props

```typescript
interface FileUploadProps {
  accept?: string; // File types to accept (default: "image/*,video/*")
  maxSize?: number; // Max size in MB (default: 100)
  onUploadComplete: (url: string) => void; // Callback with full file URL
  currentFile?: string; // Existing file URL to display
  label?: string; // Label text (default: "Upload File")
  type?: "image" | "video" | "any"; // File type filter (default: "any")
  uploadType?: "blog" | "event" | "media-photo" | "media-video"; // Storage location
}
```

## ✅ Testing Checklist

- [ ] Backend server is running
- [ ] Frontend server is running
- [ ] Logged in as admin
- [ ] Can upload images
- [ ] Can upload videos
- [ ] File preview works
- [ ] Can remove uploaded file
- [ ] File is saved in correct directory
- [ ] File can be accessed via URL
- [ ] Error messages display correctly
- [ ] Drag and drop works
- [ ] Multiple file upload works (if needed)

## 📞 Need Help?

1. Check the full documentation in `UPLOAD_SYSTEM_GUIDE.md`
2. Review backend logs for error details
3. Check browser console for frontend errors
4. Verify environment variables are set correctly
5. Ensure MongoDB is running and connected

## 🎉 Success!

If everything works:

- Files upload without errors
- Preview displays correctly
- Files are accessible via their URLs
- No console errors

Your upload system is now fully functional! 🚀

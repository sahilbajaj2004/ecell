# Upload System Guide

## Overview

The E-Cell platform has a comprehensive file upload system for handling images and videos across blogs, events, and media sections.

## Features

- ✅ Single and multiple file uploads
- ✅ Support for images (JPEG, JPG, PNG, GIF, WEBP, SVG)
- ✅ Support for videos (MP4, AVI, MOV, WMV, FLV, MKV, WEBM)
- ✅ File size limit: 100MB per file
- ✅ Organized folder structure by type
- ✅ Secure admin-only uploads
- ✅ File deletion capability
- ✅ Automatic error handling
- ✅ Preview support in frontend

## Backend Configuration

### Upload Directory Structure

```
uploads/
├── blogs/           # Blog post images
├── events/          # Event images
└── media/
    ├── photos/      # Media gallery photos
    └── videos/      # Media gallery videos
```

### API Endpoints

#### 1. Upload Single File

```http
POST /api/upload/single
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

Body:
- file: File (required)
- uploadType: string (optional) - One of: 'blog', 'event', 'media-photo', 'media-video'
```

**Response:**

```json
{
  "success": true,
  "message": "File uploaded successfully",
  "file": {
    "filename": "example-1234567890-123456789.jpg",
    "originalname": "example.jpg",
    "mimetype": "image/jpeg",
    "size": 123456,
    "url": "/uploads/blogs/example-1234567890-123456789.jpg",
    "path": "C:\\path\\to\\uploads\\blogs\\example-1234567890-123456789.jpg"
  }
}
```

#### 2. Upload Multiple Files

```http
POST /api/upload/multiple
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

Body:
- files: File[] (required, max 10 files)
- uploadType: string (optional)
```

**Response:**

```json
{
  "success": true,
  "message": "Files uploaded successfully",
  "files": [
    {
      "filename": "example1-1234567890-123456789.jpg",
      "originalname": "example1.jpg",
      "mimetype": "image/jpeg",
      "size": 123456,
      "url": "/uploads/blogs/example1-1234567890-123456789.jpg",
      "path": "C:\\path\\to\\uploads\\blogs\\example1-1234567890-123456789.jpg"
    }
  ]
}
```

#### 3. Delete File

```http
DELETE /api/upload/delete
Authorization: Bearer <admin_token>
Content-Type: application/json

Body:
{
  "fileUrl": "/uploads/blogs/example-1234567890-123456789.jpg"
}
```

**Response:**

```json
{
  "success": true,
  "message": "File deleted successfully"
}
```

#### 4. Serve Files

```http
GET /uploads/blogs/example-1234567890-123456789.jpg
```

Files are served statically from the `/uploads` directory.

## Frontend Usage

### FileUpload Component

```tsx
import FileUpload from "@/components/FileUpload";

function MyComponent() {
  const [imageUrl, setImageUrl] = useState("");

  return (
    <FileUpload
      accept="image/*" // Optional: file types to accept
      maxSize={100} // Optional: max size in MB (default: 100)
      onUploadComplete={setImageUrl} // Callback with full URL
      currentFile={imageUrl} // Optional: existing file URL
      label="Upload Image" // Optional: label text
      type="image" // Optional: 'image', 'video', or 'any'
      uploadType="blog" // Optional: 'blog', 'event', 'media-photo', 'media-video'
    />
  );
}
```

### Component Features

- Drag and drop support
- File preview (images and videos)
- Upload progress indicator
- Error handling and display
- Remove uploaded file
- Responsive design

### Configuration

The component uses the `NEXT_PUBLIC_API_URL` environment variable:

**.env.local:**

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

## Error Handling

### Common Errors

1. **File too large**

   ```json
   {
     "success": false,
     "message": "File size is too large. Maximum size is 100MB"
   }
   ```

2. **Invalid file type**

   ```json
   {
     "success": false,
     "message": "Only image and video files are allowed! Supported formats: JPEG, JPG, PNG, GIF, WEBP, SVG, MP4, AVI, MOV, WMV, FLV, MKV, WEBM"
   }
   ```

3. **No file uploaded**

   ```json
   {
     "success": false,
     "message": "No file uploaded"
   }
   ```

4. **Unauthorized**
   ```json
   {
     "message": "Access denied"
   }
   ```

## Testing

Run the upload system tests:

```bash
cd ecell-backend
node scripts/testUpload.js
```

This will test:

- Admin authentication
- Single file upload
- File serving
- File deletion

## Security Features

1. **Admin-Only Access**: All upload endpoints require admin authentication
2. **File Type Validation**: Only whitelisted file types are allowed
3. **File Size Limit**: 100MB maximum per file
4. **Error Cleanup**: Failed uploads are automatically cleaned up
5. **Path Traversal Protection**: File paths are sanitized

## Storage Considerations

- Files are stored on the server's local filesystem
- Original filenames are preserved with unique timestamps
- Directory structure is automatically created
- Consider implementing cloud storage (S3, Azure Blob) for production

## Future Enhancements

- [ ] Cloud storage integration (AWS S3, Azure Blob Storage)
- [ ] Image optimization and resizing
- [ ] Video transcoding
- [ ] Thumbnail generation
- [ ] CDN integration
- [ ] Upload progress tracking
- [ ] Batch upload with queue
- [ ] File compression

## Troubleshooting

### Upload fails with CORS error

Ensure the backend CORS configuration includes your frontend URL:

```javascript
// server.js
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:3000";
```

### Files not being served

Check that the static file middleware is configured:

```javascript
// server.js
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
```

### Upload directory not found

The system automatically creates directories, but ensure write permissions:

```bash
# Linux/Mac
chmod -R 755 uploads/

# Windows - check folder permissions
```

### Large files fail to upload

Increase the body parser limits:

```javascript
// server.js
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
```

## Support

For issues or questions:

1. Check the error logs in the backend console
2. Verify admin authentication token
3. Ensure file meets size and type requirements
4. Check network connectivity between frontend and backend

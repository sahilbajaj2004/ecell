"use client";

import React, { useState } from "react";
import { Upload, X, Image as ImageIcon, Video } from "lucide-react";
import Image from "next/image";

interface FileUploadProps {
  accept?: string;
  maxSize?: number; // in MB
  onUploadComplete: (url: string) => void;
  currentFile?: string;
  label?: string;
  type?: "image" | "video" | "any";
  uploadType?: "blog" | "event" | "media-photo" | "media-video";
}

export default function FileUpload({
  accept = "image/*,video/*",
  maxSize = 100,
  onUploadComplete,
  currentFile,
  label = "Upload File",
  type = "any",
  uploadType,
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string>(currentFile || "");
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File) => {
    setError("");

    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`);
      return;
    }

    // Validate file type
    if (type === "image" && !file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }
    if (type === "video" && !file.type.startsWith("video/")) {
      setError("Please upload a video file");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload file
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      // Add uploadType if provided
      if (uploadType) {
        formData.append("uploadType", uploadType);
      }

      const token = localStorage.getItem("adminToken");
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const baseUrl = API_BASE_URL.replace(/\/api$/, ""); // Remove /api if present

      const response = await fetch(`${API_BASE_URL}/upload/single`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Upload failed");
      }

      const data = await response.json();
      const fileUrl = `${baseUrl}${data.file.url}`;
      onUploadComplete(fileUrl);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to upload file. Please try again.";
      setError(errorMessage);
      setPreview("");
      console.error("Upload error:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setPreview("");
    setError("");
    onUploadComplete("");
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-bold mb-2">{label}</label>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {preview ? (
        <div className="relative">
          {type === "video" || preview.includes("video") ? (
            <video
              src={preview}
              className="w-full h-64 object-cover rounded-lg border border-border"
              controls
            />
          ) : (
            <Image
              src={preview}
              alt="Preview"
              width={800}
              height={256}
              className="w-full h-64 object-cover rounded-lg border border-border"
              unoptimized
            />
          )}
          <button
            type="button"
            onClick={clearFile}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
            aria-label="Remove file"
          >
            <X size={20} />
          </button>
        </div>
      ) : (
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? "border-primary bg-primary/5"
              : "border-gray-300 hover:border-primary"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept={accept}
            onChange={handleChange}
            disabled={uploading}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />

          <div className="flex flex-col items-center justify-center space-y-3">
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="text-sm text-gray-600">Uploading...</p>
              </>
            ) : (
              <>
                {type === "image" ? (
                  <ImageIcon size={48} className="text-gray-400" />
                ) : type === "video" ? (
                  <Video size={48} className="text-gray-400" />
                ) : (
                  <Upload size={48} className="text-gray-400" />
                )}
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Drop your file here, or{" "}
                    <span className="text-primary">browse</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Max size: {maxSize}MB
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import type React from "react";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Trash2, Plus, Upload } from "lucide-react";
import FileUpload from "@/components/FileUpload";

interface Media {
  _id: string;
  title: string;
  type: string;
  url: string;
  thumbnail?: string;
  category?: string;
}

export default function AdminMedia() {
  const [media, setMedia] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "photo" | "video">("all");

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/media");
      const data = await response.json();
      setMedia(data);
    } catch (error) {
      console.error("Error fetching media:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteMedia = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`http://localhost:5000/api/media/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        setMedia(media.filter((item) => item._id !== id));
      }
    } catch (error) {
      console.error("Error deleting media:", error);
    }
  };

  // Filter media based on active tab
  const filteredMedia =
    activeTab === "all"
      ? media
      : media.filter((item) => item.type === activeTab);

  // Count stats
  const photoCount = media.filter((item) => item.type === "photo").length;
  const videoCount = media.filter((item) => item.type === "video").length;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Media Management</h1>
        <button
          onClick={() => setShowUploadForm(!showUploadForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0f172a] rounded-lg hover:bg-primary-light transition-colors"
        >
          <Plus size={20} /> Upload Media
        </button>
      </div>

      {showUploadForm && (
        <UploadForm
          onSuccess={() => {
            setShowUploadForm(false);
            fetchMedia();
          }}
        />
      )}

      {/* Tabs for filtering */}
      <div className="mb-6">
        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-6 py-3 font-semibold transition-colors relative ${
              activeTab === "all"
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            All Media
            <span className="ml-2 text-sm bg-gray-100 px-2 py-0.5 rounded-full">
              {media.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("photo")}
            className={`px-6 py-3 font-semibold transition-colors relative ${
              activeTab === "photo"
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Photos
            <span className="ml-2 text-sm bg-gray-100 px-2 py-0.5 rounded-full">
              {photoCount}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`px-6 py-3 font-semibold transition-colors relative ${
              activeTab === "video"
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Videos
            <span className="ml-2 text-sm bg-gray-100 px-2 py-0.5 rounded-full">
              {videoCount}
            </span>
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-muted">Loading...</p>
      ) : filteredMedia.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedia.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow overflow-hidden"
            >
              {item.type === "photo" ? (
                <div className="w-full h-48 relative">
                  <Image
                    src={item.url || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-full h-48 relative bg-gray-900">
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-500">
                        Video (No Thumbnail)
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <svg
                        className="w-8 h-8 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}
              <div className="p-4">
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted mb-3">{item.type}</p>
                <button
                  onClick={() => deleteMedia(item._id)}
                  className="w-full p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted text-lg">
            {activeTab === "all"
              ? "No media uploaded yet"
              : activeTab === "photo"
              ? "No photos uploaded yet"
              : "No videos uploaded yet"}
          </p>
          <button
            onClick={() => setShowUploadForm(true)}
            className="mt-4 px-6 py-2 bg-primary text-[#0f172a] rounded-lg hover:bg-primary-light transition-colors"
          >
            Upload{" "}
            {activeTab === "all"
              ? "Media"
              : activeTab === "photo"
              ? "Photo"
              : "Video"}
          </button>
        </div>
      )}
    </div>
  );
}

function UploadForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    title: "",
    type: "photo" as "photo" | "video",
    url: "",
    thumbnail: "",
    category: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch("http://localhost:5000/api/media", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to upload media");
      }

      setFormData({
        title: "",
        type: "photo",
        url: "",
        thumbnail: "",
        category: "",
      });
      onSuccess();
    } catch {
      setError("Error uploading media. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-8 mb-8 max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Upload Media</h2>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Media title"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="photo">Photo</option>
              <option value="video">Video</option>
            </select>
          </div>
        </div>

        {/* File Upload Component */}
        <FileUpload
          accept={formData.type === "photo" ? "image/*" : "video/*"}
          maxSize={formData.type === "photo" ? 10 : 100}
          onUploadComplete={(url) => setFormData((prev) => ({ ...prev, url }))}
          currentFile={formData.url}
          label={`Upload ${formData.type === "photo" ? "Photo" : "Video"}`}
          type={formData.type === "photo" ? "image" : "video"}
          uploadType={formData.type === "photo" ? "media-photo" : "media-video"}
        />

        {formData.type === "video" && formData.url && (
          <FileUpload
            accept="image/*"
            maxSize={5}
            onUploadComplete={(url) =>
              setFormData((prev) => ({ ...prev, thumbnail: url }))
            }
            currentFile={formData.thumbnail}
            label="Upload Video Thumbnail (Optional)"
            type="image"
            uploadType="media-photo"
          />
        )}

        <div>
          <label className="block text-sm font-bold mb-2">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g., Event, Workshop, Highlight"
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-primary text-[#0f172a] font-bold rounded-lg hover:bg-primary-light transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <Upload size={20} /> {loading ? "Uploading..." : "Upload Media"}
        </button>
      </form>
    </div>
  );
}

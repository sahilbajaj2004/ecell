"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useSocket } from "@/hooks/useSocket";

interface Video {
  _id: string;
  title: string;
  type: string;
  url: string;
  thumbnail?: string;
  category?: string;
  createdAt: string;
  duration?: number;
}

export default function Videos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const socket = useSocket();

  useEffect(() => {
    fetchVideos();
  }, []);

  useEffect(() => {
    if (!socket) return;

    const handleUploaded = (newMedia: Video) => {
      if (newMedia.type === "video") {
        setVideos((prev) => [newMedia, ...prev]);
      }
    };

    const handleDeleted = (mediaId: string) => {
      setVideos((prev) => prev.filter((v) => v._id !== mediaId));
    };

    socket.on("media-uploaded", handleUploaded);
    socket.on("media-deleted", handleDeleted);

    return () => {
      socket.off("media-uploaded", handleUploaded);
      socket.off("media-deleted", handleDeleted);
    };
  }, [socket]);

  const fetchVideos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/media?type=video");
      const data = await res.json();
      setVideos(data);
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setLoading(false);
    }
  };

  const isYouTube = (url: string) =>
    /youtube\.com\/watch\?v=|youtu\.be\//i.test(url);

  const youTubeEmbedSrc = (url: string) => {
    const idMatch =
      url.match(/[?&]v=([^&]+)/)?.[1] ||
      url.match(/youtu\.be\/([^?&]+)/)?.[1] ||
      "";
    return idMatch ? `https://www.youtube.com/embed/${idMatch}` : "";
  };

  const isVimeo = (url: string) => /vimeo\.com\/\d+/i.test(url);
  const vimeoEmbedSrc = (url: string) => {
    const idMatch = url.match(/vimeo\.com\/(\d+)/)?.[1] || "";
    return idMatch ? `https://player.vimeo.com/video/${idMatch}` : "";
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-fade-in">
            Video Library
          </h1>
          <p
            className="text-lg text-gray-100 text-balance animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Talks, recaps, and highlights from our community.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 rounded-lg bg-gray-200 shimmer"
                ></div>
              ))}
            </div>
          ) : videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, index) => (
                <div
                  key={video._id}
                  onClick={() => setSelectedVideo(video)}
                  className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow group cursor-pointer bg-gray-200 card-hover animate-scale-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="image-zoom-container">
                    <Image
                      src={
                        video.thumbnail ||
                        "/placeholder.svg?height=300&width=400&query=video-thumbnail"
                      }
                      alt={video.title || "Video thumbnail"}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  </div>
                  {video.title && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                      <p className="text-white p-4 font-medium">
                        {video.title}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12 animate-fade-in">
              No videos available
            </p>
          )}
        </div>
      </section>

      {/* Lightbox/Player Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 hover:scale-110 transition-all"
            aria-label="Close"
          >
            <X size={32} />
          </button>

          <div
            className="relative w-full max-w-5xl aspect-video bg-black rounded-md overflow-hidden animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {isYouTube(selectedVideo.url) ? (
              <iframe
                src={youTubeEmbedSrc(selectedVideo.url)}
                title={selectedVideo.title || "Video"}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : isVimeo(selectedVideo.url) ? (
              <iframe
                src={vimeoEmbedSrc(selectedVideo.url)}
                title={selectedVideo.title || "Video"}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={selectedVideo.url}
                className="w-full h-full"
                controls
                poster={selectedVideo.thumbnail}
              />
            )}

            {/* {selectedVideo.title && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-3">
                <h3 className="text-base md:text-lg font-semibold">{selectedVideo.title}</h3>
              </div>
            )} */}
          </div>
        </div>
      )}
    </div>
  );
}

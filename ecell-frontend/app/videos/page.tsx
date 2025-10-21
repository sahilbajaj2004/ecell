"use client"

import { useEffect, useState } from "react"
import { Play, X } from "lucide-react"
import { useSocket } from "@/hooks/useSocket"
import Image from "next/image"

interface Video {
  _id: string
  url: string
  thumbnail?: string
  title?: string
  type: string
}

export default function Videos() {
  const socket = useSocket()
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/media?type=video")
        const data: Video[] = await response.json()
        setVideos(data)
      } catch (error) {
        console.error("Error fetching videos:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchVideos()
  }, [])

  useEffect(() => {
    if (!socket) return

    const handleUploaded = (newMedia: Video) => {
      if (newMedia.type === "video") {
        setVideos((prev) => [newMedia, ...prev])
      }
    }

    const handleDeleted = (mediaId: string) => {
      setVideos((prev) => prev.filter((video) => video._id !== mediaId))
    }

    socket.on("media-uploaded", handleUploaded)
    socket.on("media-deleted", handleDeleted)

    return () => {
      socket.off("media-uploaded", handleUploaded)
      socket.off("media-deleted", handleDeleted)
    }
  }, [socket])

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Videos</h1>
          <p className="text-lg text-gray-100 text-balance">
            Watch highlights from our events and educational content.
          </p>

          {loading ? (
            <p className="text-center text-muted py-12">Loading...</p>
          ) : videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video) => (
                <button
                  key={video._id}
                  onClick={() => setSelectedVideo(video)}
                  className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <Image
                    src={video.thumbnail || "/placeholder.svg?height=300&width=400&query=video-thumbnail"}
                    alt={video.title || "Video thumbnail"}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                    <Play className="w-16 h-16 text-white opacity-0 group-hover:opacity-100 transition-opacity fill-white" />
                  </div>
                  {video.title && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                      <p className="text-white font-bold">{video.title}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12">No videos available</p>
          )}
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="relative max-w-5xl w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={selectedVideo.url}
              title={selectedVideo.title || "Video"}
              className="w-full h-full rounded-lg"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
        </div>
      )}
    </div>
  )
}

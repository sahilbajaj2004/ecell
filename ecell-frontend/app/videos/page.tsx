"use client"

import { useEffect, useState } from "react"
import { Play } from "lucide-react"
import { useSocket } from "@/hooks/useSocket"

export default function Videos() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const socket = useSocket()

  useEffect(() => {
    fetchVideos()
  }, [])

  useEffect(() => {
    if (!socket) return

    socket.on("media-uploaded", (newMedia) => {
      if (newMedia.type === "video") {
        setVideos((prev) => [newMedia, ...prev])
      }
    })

    socket.on("media-deleted", (mediaId) => {
      setVideos((prev) => prev.filter((video) => video._id !== mediaId))
    })

    return () => {
      socket.off("media-uploaded")
      socket.off("media-deleted")
    }
  }, [socket])

  const fetchVideos = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/media?type=video")
      const data = await response.json()
      setVideos(data)
    } catch (error) {
      console.error("Error fetching videos:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Videos</h1>
          <p className="text-lg text-gray-100 text-balance">
            Watch highlights from our events and educational content.
          </p>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <p className="text-center text-muted">Loading videos...</p>
          ) : videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video) => (
                <a
                  key={video._id}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <img
                    src={video.thumbnail || "/placeholder.svg?height=300&width=400&query=video-thumbnail"}
                    alt={video.title}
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
                </a>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12">No videos available</p>
          )}
        </div>
      </section>
    </div>
  )
}

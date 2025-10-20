"use client"

import { useEffect, useState } from "react"
import { useSocket } from "@/hooks/useSocket"

export default function Photos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const socket = useSocket()

  useEffect(() => {
    fetchPhotos()
  }, [])

  useEffect(() => {
    if (!socket) return

    socket.on("media-uploaded", (newMedia) => {
      if (newMedia.type === "photo") {
        setPhotos((prev) => [newMedia, ...prev])
      }
    })

    socket.on("media-deleted", (mediaId) => {
      setPhotos((prev) => prev.filter((photo) => photo._id !== mediaId))
    })

    return () => {
      socket.off("media-uploaded")
      socket.off("media-deleted")
    }
  }, [socket])

  const fetchPhotos = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/media?type=photo")
      const data = await response.json()
      setPhotos(data)
    } catch (error) {
      console.error("Error fetching photos:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Photo Gallery</h1>
          <p className="text-lg text-gray-100 text-balance">Moments from our events and community activities.</p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <p className="text-center text-muted">Loading photos...</p>
          ) : photos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <div
                  key={photo._id}
                  className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow group cursor-pointer"
                >
                  <img
                    src={photo.url || "/placeholder.svg"}
                    alt={photo.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {photo.title && (
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end">
                      <p className="text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        {photo.title}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12">No photos available</p>
          )}
        </div>
      </section>
    </div>
  )
}

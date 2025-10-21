"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useSocket } from "@/hooks/useSocket"
import { X } from "lucide-react"

interface Photo {
  _id: string
  title: string
  type: string
  url: string
  category?: string
  createdAt: string
}

export default function Photos() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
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
                  onClick={() => setSelectedPhoto(photo)}
                  className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow group cursor-pointer bg-gray-200"
                >
                  <div className="relative w-full h-64">
                    <Image
                      src={photo.url || "/placeholder.svg"}
                      alt={photo.title || "Photo"}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  </div>
                  {photo.title && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                      <p className="text-white p-4 font-medium">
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

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <div
            className="relative max-w-6xl max-h-[90vh] w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedPhoto.url}
              alt={selectedPhoto.title || "Photo"}
              fill
              className="object-contain"
              unoptimized
            />
            {selectedPhoto.title && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
                <h3 className="text-xl font-semibold">{selectedPhoto.title}</h3>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search } from "lucide-react"
import { useSocket } from "@/hooks/useSocket"

type Blog = {
  _id: string
  title: string
  content: string
  image?: string
  tags?: string[]
  createdAt: string
}

export default function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const socket = useSocket()

  useEffect(() => {
    fetchBlogs()
  }, [])

  useEffect(() => {
    if (!socket) return

    socket.on("blog-created", (newBlog) => {
      setBlogs((prev) => [newBlog, ...prev])
    })

    socket.on("blog-updated", (updatedBlog) => {
      setBlogs((prev) => prev.map((blog) => (blog._id === updatedBlog._id ? updatedBlog : blog)))
    })

    socket.on("blog-deleted", (blogId) => {
      setBlogs((prev) => prev.filter((blog) => blog._id !== blogId))
    })

    return () => {
      socket.off("blog-created")
      socket.off("blog-updated")
      socket.off("blog-deleted")
    }
  }, [socket])

  const fetchBlogs = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/blogs")
      const data = await response.json()
      setBlogs(data)
    } catch (error) {
      console.error("Error fetching blogs:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Blog
          </h1>
          <p className="text-lg text-gray-100 text-balance">
            Insights, stories, and tips from our entrepreneurial community.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search className="absolute left-4 top-3 text-muted" size={20} />
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="py-16 md:py-24 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <p className="text-center text-muted">Loading blogs...</p>
          ) : filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog._id}
                  className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <Image
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.title}
                    width={800}
                    height={384}
                    className="w-full h-48 object-cover"
                    style={{ objectFit: "cover" }}
                    priority={true}
                  />
                  <Image
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.title}
                    width={800}
                    height={192}
                    className="w-full h-48 object-cover"
                    style={{ objectFit: "cover" }}
                    priority={true}
                  />
                  <div className="p-6 text-[#0f172a]">
                    <div className="flex gap-2 mb-3">
                      {blog.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-primary text-white px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-2 line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-muted text-sm mb-4 line-clamp-3">
                      {blog.content}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted">
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </span>
                      <Link
                        href={`/blogs/${blog._id}`}
                        className="text-accent hover:text-accent-light font-bold"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12">No blogs found</p>
          )}
        </div>
      </section>
    </div>
  );
}

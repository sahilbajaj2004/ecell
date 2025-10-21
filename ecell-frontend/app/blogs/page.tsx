"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { useSocket } from "@/hooks/useSocket";

type Blog = {
  _id: string;
  title: string;
  content: string;
  image?: string;
  tags?: string[];
  createdAt: string;
};

export default function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  useEffect(() => {
    fetchBlogs();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on("blog-created", (newBlog) => {
      setBlogs((prev) => [newBlog, ...prev]);
    });

    socket.on("blog-updated", (updatedBlog) => {
      setBlogs((prev) =>
        prev.map((blog) => (blog._id === updatedBlog._id ? updatedBlog : blog))
      );
    });

    socket.on("blog-deleted", (blogId) => {
      setBlogs((prev) => prev.filter((blog) => blog._id !== blogId));
    });

    return () => {
      socket.off("blog-created");
      socket.off("blog-updated");
      socket.off("blog-deleted");
    };
  }, [socket]);

  const fetchBlogs = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/blogs");
      const data = await response.json();
      setBlogs(data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-fade-in">
            Blog
          </h1>
          <p
            className="text-lg text-gray-100 text-balance animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Insights, stories, and tips from our entrepreneurial community.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 -mt-6 text-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative animate-scale-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-colors"
              size={20}
            />
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-border bg-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 hover:shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white border border-border rounded-xl overflow-hidden animate-pulse"
                >
                  <div className="w-full h-48 bg-gray-200 shimmer"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-3 shimmer"></div>
                    <div className="h-6 bg-gray-200 rounded mb-2 shimmer"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4 shimmer"></div>
                    <div className="flex justify-between">
                      <div className="h-4 w-24 bg-gray-200 rounded shimmer"></div>
                      <div className="h-4 w-20 bg-gray-200 rounded shimmer"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog, index) => (
                <article
                  key={blog._id}
                  className="group bg-white border border-border rounded-xl overflow-hidden card-hover animate-scale-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="image-zoom-container h-48">
                    <Image
                      src={blog.image || "/placeholder.svg"}
                      alt={blog.title}
                      width={800}
                      height={384}
                      className="w-full h-48 object-cover image-zoom"
                      style={{ objectFit: "cover" }}
                      priority={true}
                    />
                  </div>
                  <div className="p-6 text-[#0f172a]">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {blog.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-primary text-[#0f172a] px-3 py-1 rounded-full font-medium shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-muted text-sm mb-4 line-clamp-3 leading-relaxed">
                      {blog.content}
                    </p>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <span className="text-xs text-muted font-medium">
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </span>
                      <Link
                        href={`/blogs/${blog._id}`}
                        className="text-accent hover:text-accent-light font-bold inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 animate-fade-in">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">No blogs found</h3>
              <p className="text-muted">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

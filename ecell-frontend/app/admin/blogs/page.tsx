"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Edit2, Trash2, Plus } from "lucide-react";

interface Blog {
  _id: string;
  title: string;
  author?: {
    name: string;
  };
  createdAt: string;
}

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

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

  const deleteBlog = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`http://localhost:5000/api/blogs/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        setBlogs(blogs.filter((blog) => blog._id !== id));
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-[#0f172a]">Blogs</h1>
        <Link
          href="/admin/blogs/new"
          className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0f172a] rounded-lg hover:bg-primary-light transition-colors"
        >
          <Plus size={20} /> New Blog
        </Link>
      </div>

      {loading ? (
        <p className="text-muted">Loading...</p>
      ) : blogs.length > 0 ? (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-[#0f172a]">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-[#0f172a]">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-[#0f172a]">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-[#0f172a]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr
                  key={blog._id}
                  className="border-b border-border hover:bg-gray-50"
                >
                  <td className="px-6 py-4 text-[#0f172a]">{blog.title}</td>
                  <td className="px-6 py-4 text-[#0f172a]">
                    {blog.author?.name}
                  </td>
                  <td className="px-6 py-4 text-[#0f172a]">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <Link
                      href={`/admin/blogs/${blog._id}`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} />
                    </Link>
                    <button
                      onClick={() => deleteBlog(blog._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-muted text-center py-8">No blogs yet</p>
      )}
    </div>
  );
}

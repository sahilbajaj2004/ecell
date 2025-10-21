"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";

export default function BlogDetail() {
  const params = useParams();
  const blogId = params.id as string;
  interface Blog {
    title: string;
    image?: string;
    createdAt: string;
    author?: {
      name: string;
    };
    content: string;
    tags?: string[];
  }

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/blogs/${blogId}`
        );
        const data = await response.json();
        setBlog(data);
      } catch (error) {
        console.error("Error fetching blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [blogId]);

  if (loading)
    return <div className="text-center py-12 text-[#0f172a]">Loading...</div>;
  if (!blog)
    return (
      <div className="text-center py-12 text-[#0f172a]">Blog not found</div>
    );

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blogs"
            className="flex items-center gap-2 text-gray-200 hover:text-white mb-4"
          >
            <ArrowLeft size={20} /> Back to Blogs
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold text-balance">
            {blog.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {blog.image && (
            <img
              src={blog.image || "/placeholder.svg"}
              alt={blog.title}
              className="w-full h-96 object-cover rounded-lg mb-8"
            />
          )}

          <div className="flex flex-wrap gap-4 mb-8 text-sm text-muted">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
            </div>
            {blog.author && (
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{blog.author.name}</span>
              </div>
            )}
          </div>

          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg leading-relaxed text-foreground whitespace-pre-wrap">
              {blog.content}
            </p>
          </div>

          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-8 border-t border-border">
              {blog.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary text-white rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Blogs */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">More Blogs</h2>
          <Link
            href="/blogs"
            className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors"
          >
            View All Blogs
          </Link>
        </div>
      </section>
    </div>
  );
}

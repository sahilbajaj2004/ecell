"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Calendar, ImageIcon, Settings } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    blogs: 0,
    events: 0,
    media: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const [blogsRes, eventsRes, mediaRes] = await Promise.all([
        fetch(`${apiUrl}/blogs`),
        fetch(`${apiUrl}/events`),
        fetch(`${apiUrl}/media`),
      ]);

      const blogs = await blogsRes.json();
      const events = await eventsRes.json();
      const media = await mediaRes.json();

      setStats({
        blogs: blogs.length,
        events: events.length,
        media: media.length,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const statCards = [
    {
      icon: FileText,
      label: "Total Blogs",
      value: stats.blogs,
      color: "#dbeafe",
      iconColor: "#2563eb",
    },
    {
      icon: Calendar,
      label: "Total Events",
      value: stats.events,
      color: "#d1fae5",
      iconColor: "#059669",
    },
    {
      icon: ImageIcon,
      label: "Total Media",
      value: stats.media,
      color: "#e9d5ff",
      iconColor: "#9333ea",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p style={{ color: "#6b7280" }}>Welcome to E-Cell Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: "#6b7280" }}>
                    {card.label}
                  </p>
                  <p className="text-3xl font-bold mt-2">{card.value}</p>
                </div>
                <div
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: card.color, color: card.iconColor }}
                >
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            href="/admin/blogs/new"
            className="p-4 rounded-lg hover:bg-gray-50 transition-colors text-center"
            style={{ border: "1px solid #e5e7eb" }}
          >
            <FileText
              className="w-8 h-8 mx-auto mb-2"
              style={{ color: "#1e3a8a" }}
            />
            <p className="font-bold">Create Blog</p>
          </Link>
          <Link
            href="/admin/events/new"
            className="p-4 rounded-lg hover:bg-gray-50 transition-colors text-center"
            style={{ border: "1px solid #e5e7eb" }}
          >
            <Calendar
              className="w-8 h-8 mx-auto mb-2"
              style={{ color: "#1e3a8a" }}
            />
            <p className="font-bold">Create Event</p>
          </Link>
          <Link
            href="/admin/media"
            className="p-4 rounded-lg hover:bg-gray-50 transition-colors text-center"
            style={{ border: "1px solid #e5e7eb" }}
          >
            <ImageIcon
              className="w-8 h-8 mx-auto mb-2"
              style={{ color: "#1e3a8a" }}
            />
            <p className="font-bold">Upload Media</p>
          </Link>
          <Link
            href="/admin/settings"
            className="p-4 rounded-lg hover:bg-gray-50 transition-colors text-center"
            style={{ border: "1px solid #e5e7eb" }}
          >
            <Settings
              className="w-8 h-8 mx-auto mb-2"
              style={{ color: "#1e3a8a" }}
            />
            <p className="font-bold">Settings</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

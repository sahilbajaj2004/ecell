"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Calendar,
  ImageIcon,
  Settings,
  LogOut,
} from "lucide-react";
import { useState } from "react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen] = useState(true);

  const menuItems = [
    { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/blogs", icon: FileText, label: "Blogs" },
    { href: "/admin/events", icon: Calendar, label: "Events" },
    { href: "/admin/media", icon: ImageIcon, label: "Media" },
    { href: "/admin/settings", icon: Settings, label: "Settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    window.location.href = "/admin/login";
  };

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-20"
      } text-white transition-all duration-300 flex flex-col`}
      style={{ backgroundColor: "#1e3a8a" }}
    >
      {/* Logo */}
      <div
        className="p-4"
        style={{ borderBottom: "1px solid rgba(59, 130, 246, 0.3)" }}
      >
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <span className="font-bold" style={{ color: "#1e3a8a" }}>
              E
            </span>
          </div>
          {isOpen && <span className="font-bold text-lg">E-Cell</span>}
        </Link>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
              style={{
                backgroundColor: isActive
                  ? "rgba(59, 130, 246, 0.3)"
                  : "transparent",
              }}
              onMouseEnter={(e) => {
                if (!isActive)
                  e.currentTarget.style.backgroundColor =
                    "rgba(59, 130, 246, 0.2)";
              }}
              onMouseLeave={(e) => {
                if (!isActive)
                  e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <Icon size={20} />
              {isOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div
        className="p-4"
        style={{ borderTop: "1px solid rgba(59, 130, 246, 0.3)" }}
      >
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "rgba(59, 130, 246, 0.2)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "transparent")
          }
        >
          <LogOut size={20} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}

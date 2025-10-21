"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin/sidebar";
import AdminHeader from "@/components/admin/header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Public pages that don't require authentication
  const publicPages = ["/admin/login", "/admin/register"];
  const isPublicPage = publicPages.includes(pathname);

  useEffect(() => {
    // Skip authentication check for public pages
    if (isPublicPage) {
      setLoading(false);
      setIsAuthenticated(false);
      return;
    }

    const verifyAuth = async () => {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        setIsAuthenticated(false);
        setLoading(false);
        router.push("/admin/login");
        return;
      }

      // Verify token with backend
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const response = await fetch(`${apiUrl}/auth/verify`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          if (data.valid && data.role === "admin") {
            setIsAuthenticated(true);
            setLoading(false);
          } else {
            localStorage.removeItem("adminToken");
            localStorage.removeItem("adminUser");
            setIsAuthenticated(false);
            setLoading(false);
            router.push("/admin/login");
          }
        } else {
          // Token is invalid
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminUser");
          setIsAuthenticated(false);
          setLoading(false);
          router.push("/admin/login");
        }
      } catch (error) {
        console.error("Auth verification failed:", error);
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
        setIsAuthenticated(false);
        setLoading(false);
        router.push("/admin/login");
      }
    };

    verifyAuth();
  }, [router, isPublicPage, pathname]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  // Render public pages without the admin layout
  if (isPublicPage) {
    return <>{children}</>;
  }

  // Block access if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100 text-[#0f172a]">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />
        <main className="flex-1 overflow-auto ">{children}</main>
      </div>
    </div>
  );
}

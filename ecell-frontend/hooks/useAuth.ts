"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function useAuth(requireAdmin = true) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const verifyAuth = async () => {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        setIsAuthenticated(false);
        setLoading(false);
        if (requireAdmin) {
          router.push("/admin/login");
        }
        return;
      }

      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const response = await fetch(`${apiUrl}/auth/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          if (data.valid && data.user) {
            if (requireAdmin && data.role !== "admin") {
              // Not an admin
              localStorage.removeItem("adminToken");
              localStorage.removeItem("adminUser");
              setIsAuthenticated(false);
              router.push("/admin/login");
            } else {
              setIsAuthenticated(true);
              setUser(data.user);
            }
          } else {
            // Invalid response
            localStorage.removeItem("adminToken");
            localStorage.removeItem("adminUser");
            setIsAuthenticated(false);
            if (requireAdmin) {
              router.push("/admin/login");
            }
          }
        } else {
          // Token is invalid
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminUser");
          setIsAuthenticated(false);
          if (requireAdmin) {
            router.push("/admin/login");
          }
        }
      } catch (error) {
        console.error("Auth verification failed:", error);
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
        setIsAuthenticated(false);
        if (requireAdmin) {
          router.push("/admin/login");
        }
      } finally {
        setLoading(false);
      }
    };

    verifyAuth();
  }, [router, requireAdmin]);

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    setIsAuthenticated(false);
    setUser(null);
    router.push("/admin/login");
  };

  return { isAuthenticated, user, loading, logout };
}

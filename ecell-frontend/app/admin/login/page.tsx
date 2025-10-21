"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Check if already logged in
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("adminToken");
      if (token) {
        try {
          const response = await fetch(
            "http://localhost:5000/api/auth/verify",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (response.ok) {
            // Already logged in, redirect to dashboard
            router.push("/admin/dashboard");
          }
        } catch (error) {
          // Token is invalid, remove it
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminUser");
        }
      }
    };

    checkAuth();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const response = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminUser", JSON.stringify(data.user));
      router.push("/admin/dashboard");
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: "linear-gradient(to bottom right, #1e3a8a, #3b82f6)",
      }}
    >
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex justify-center mb-6">
            <div
              className="w-16 h-16 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "#1e3a8a" }}
            >
              <LogIn className="w-8 h-8 text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center mb-2 text-[#0f172a]">
            Admin Login
          </h1>
          <p className="text-center mb-8" style={{ color: "#6b7280" }}>
            Secure access to E-Cell admin panel
          </p>

          {error && (
            <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-[#0f172a]">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2"
                style={
                  {
                    border: "1px solid #0f172a",
                    "--tw-ring-color": "#3b82f6",
                  } as React.CSSProperties
                }
                required
              />
            </div>

            <div className="">
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2"
                style={
                  {
                    border: "1px solid #0f172a",
                    "--tw-ring-color": "#3b82f6",
                  } as React.CSSProperties
                }
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 text-white font-bold rounded-lg transition-colors disabled:opacity-50"
              style={{ backgroundColor: loading ? "#9ca3af" : "#1e3a8a" }}
              onMouseEnter={(e) =>
                !loading && (e.currentTarget.style.backgroundColor = "#3b82f6")
              }
              onMouseLeave={(e) =>
                !loading && (e.currentTarget.style.backgroundColor = "#1e3a8a")
              }
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: "#6b7280" }}>
            For security, registration is disabled. Contact administrator for
            credentials.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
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

          <h1 className="text-3xl font-bold text-center mb-2">Admin Login</h1>
          <p className="text-center mb-8" style={{ color: "#6b7280" }}>
            Secure access to E-Cell admin panel
          </p>

          {/* Default Credentials Info */}
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p className="font-bold text-blue-900 mb-2">
              🔐 Default Admin Credentials:
            </p>
            <p className="text-blue-800">
              <strong>Email:</strong> admin@ecell.com
            </p>
            <p className="text-blue-800">
              <strong>Password:</strong> ECell@Admin2025!
            </p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@ecell.com"
                className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2"
                style={
                  {
                    border: "1px solid #e5e7eb",
                    "--tw-ring-color": "#3b82f6",
                  } as React.CSSProperties
                }
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2"
                style={
                  {
                    border: "1px solid #e5e7eb",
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
            For security, registration is disabled. Use the default credentials
            above.
          </p>
        </div>
      </div>
    </div>
  );
}

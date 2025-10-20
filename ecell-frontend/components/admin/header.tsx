"use client";

import { useEffect, useState } from "react";

interface User {
  name: string;
  email: string;
}

export default function AdminHeader() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("adminUser");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  return (
    <header
      className="bg-white px-8 py-4 flex justify-between items-center"
      style={{ borderBottom: "1px solid #e5e7eb" }}
    >
      <h2 className="text-xl font-bold">Admin Panel</h2>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-bold text-sm">{user?.name || "Admin"}</p>
          <p className="text-xs" style={{ color: "#6b7280" }}>
            {user?.email}
          </p>
        </div>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
          style={{ backgroundColor: "#1e3a8a" }}
        >
          {user?.name?.charAt(0) || "A"}
        </div>
      </div>
    </header>
  );
}

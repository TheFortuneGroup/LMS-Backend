"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useAuth } from "@/context/AuthContext";

export default function DashboardLayout({ children, requireRole }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) { router.replace("/login"); return; }
    // If a specific role is required and user doesn't have it, redirect
    if (requireRole && user.role !== requireRole) {
      router.replace(user.role === "teacher" ? "/teacher/dashboard" : "/dashboard");
    }
  }, [user, loading, requireRole, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F4F7FB]">
        <div className="w-8 h-8 border-4 border-[#1A73E8]/20 border-t-[#1A73E8] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#F4F7FB] overflow-hidden">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

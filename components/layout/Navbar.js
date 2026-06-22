"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toApiUrl } from "@/lib/services/apiClient";
import {
  Menu, Search, LayoutGrid, ChevronDown,
  User, Settings, HelpCircle, LogOut, BookOpen, GraduationCap,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar({ onMenuClick }) {
  const { user, logout, isTeacher } = useAuth();
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);
  const profileRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (gridRef.current && !gridRef.current.contains(e.target)) setGridOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const initials = user?.name?.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-30 h-[64px] bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_1px_12px_rgba(0,0,0,0.06)] flex items-center px-4 sm:px-6 gap-4">
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-[#6B7280] hover:text-[#121212] hover:bg-[#F4F7FB] transition-all"
        >
          <Menu size={20} />
        </button>
        <button className="hidden sm:flex items-center gap-3 bg-[#F4F7FB] border border-[#E2E8F0] rounded-xl px-4 py-2 text-sm text-[#818181] hover:border-[#1A73E8]/40 transition-all min-w-[220px]">
          <Search size={15} className="text-[#9CA3AF]" />
          <span>Search…</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        {/* Role badge */}
        <span className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${
          isTeacher ? "bg-violet-100 text-violet-600" : "bg-[#1A73E8]/10 text-[#1A73E8]"
        }`}>
          {isTeacher ? <GraduationCap size={12} /> : <BookOpen size={12} />}
          {isTeacher ? "Instructor" : "Student"}
        </span>

        {/* App grid */}
        <div className="relative" ref={gridRef}>
          <button
            onClick={() => setGridOpen((v) => !v)}
            className={`p-2 rounded-xl transition-all ${gridOpen ? "bg-[#1A73E8]/10 text-[#1A73E8]" : "text-[#6B7280] hover:bg-[#F4F7FB]"}`}
          >
            <LayoutGrid size={20} />
          </button>
          {gridOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-48 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-3 z-50">
              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest px-2 mb-2">Quick Access</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Dashboard", icon: "📊", href: isTeacher ? "/teacher/dashboard" : "/dashboard" },
                  { label: "Courses", icon: "📚", href: isTeacher ? "/teacher/courses" : "/courses" },
                  { label: "Settings", icon: "⚙️", href: isTeacher ? "/teacher/settings" : "/settings" },
                ].map((app) => (
                  <a key={app.label} href={app.href} className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl hover:bg-[#F4F7FB] transition-colors">
                    <span className="text-xl">{app.icon}</span>
                    <span className="text-[10px] font-medium text-[#6B7280]">{app.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="w-px h-6 bg-[#E2E8F0]" />

        {/* Profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((v) => !v)}
            className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-xl hover:bg-[#F4F7FB] transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-[#1A73E8]/10 flex items-center justify-center text-[#1A73E8] font-bold text-xs ring-2 ring-[#E2E8F0]">
              {user?.avatar_url ? (
                <img src={toApiUrl(user.avatar_url)} alt="avatar" className="w-full h-full rounded-full object-cover" />
              ) : initials}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-bold text-[#121212] leading-tight">{user?.name?.split(" ")[0]}</p>
              <p className="text-[10px] text-[#818181] capitalize">{isTeacher ? "Instructor" : "Student"}</p>
            </div>
            <ChevronDown size={13} className={`hidden md:block text-[#9CA3AF] transition-transform ${profileOpen ? "rotate-180" : ""}`} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-52 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-[#E2E8F0]">
                <p className="text-sm font-bold text-[#121212]">{user?.name}</p>
                <p className="text-xs text-[#818181]">{user?.email}</p>
              </div>
              <div className="p-2">
                {[
                  { icon: <User size={14} />, label: "Profile", href: isTeacher ? "/teacher/profile" : "/profile" },
                  { icon: <Settings size={14} />, label: "Settings", href: isTeacher ? "/teacher/settings" : "/settings" },
                  { icon: <HelpCircle size={14} />, label: "Help", href: "/help" },
                ].map((item) => (
                  <a key={item.label} href={item.href} className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-[#4B5563] hover:bg-[#F4F7FB] transition-colors">
                    <span className="text-[#9CA3AF]">{item.icon}</span>
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="p-2 border-t border-[#E2E8F0]">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={14} />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Search,
  Menu,
  X,
  Sparkles,
  Code2,
  BarChart3,
  Globe2,
  Cpu,
  PenTool,
} from "lucide-react";
import Link from "next/link";


const categories = [
  { icon: <Code2 size={15} />, label: "Development" },
  { icon: <BarChart3 size={15} />, label: "Data Science" },
  { icon: <Cpu size={15} />, label: "AI & ML" },
  { icon: <PenTool size={15} />, label: "Design" },
  { icon: <Globe2 size={15} />, label: "Business" },
];

export default function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header
      className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_2px_24px_rgba(26,115,232,0.08)] border-b border-[#E2E8F0]"
          : "bg-white border-b border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-[68px] gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="w-8 h-8 rounded-lg bg-[#1A73E8] flex items-center justify-center shadow-md group-hover:shadow-[#1A73E8]/40 transition-shadow duration-300">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-[#121212] font-extrabold text-xl tracking-tight">
              skill<span className="text-[#1A73E8]">ify</span>
            </span>
          </a>

          {/* Explore Dropdown */}
          <div className="hidden md:block relative" ref={dropdownRef}>
            <button
              onClick={() => setExploreOpen((v) => !v)}
              className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${exploreOpen
                  ? "bg-[#F4F7FB] text-[#1A73E8]"
                  : "text-[#6B7280] hover:text-[#121212] hover:bg-[#F4F7FB]"
                }`}
            >
              Explore
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${exploreOpen ? "rotate-180" : ""}`}
              />
            </button>

            {exploreOpen && (
              <div className="absolute top-[calc(100%+10px)] left-0 w-56 bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-[#E2E8F0] overflow-hidden animate-fadeInDown">
                <div className="px-3 pt-3 pb-1">
                  <p className="text-[10px] font-bold text-[#818181] uppercase tracking-widest px-2 mb-2">
                    Browse Topics
                  </p>
                  {categories.map((c) => (
                    <a
                      key={c.label}
                      href="#"
                      className="flex items-center gap-3 px-2 py-2.5 rounded-xl text-sm text-[#121212] hover:bg-[#F4F7FB] hover:text-[#1A73E8] transition-all duration-150 group"
                    >
                      <span className="text-[#1A73E8] group-hover:scale-110 transition-transform duration-150">
                        {c.icon}
                      </span>
                      {c.label}
                    </a>
                  ))}
                </div>
                <div className="border-t border-[#E2E8F0] px-5 py-3">
                  <a href="#" className="text-xs text-[#1A73E8] font-semibold hover:underline">
                    View all categories →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-sm mx-2">
            <div className="relative w-full">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#818181]"
              />
              <input
                type="text"
                placeholder="Search for anything…"
                className="w-full pl-9 pr-4 py-2 rounded-xl text-sm bg-[#F4F7FB] border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] text-[#121212] placeholder-[#818181] transition-all duration-200"
              />
            </div>
          </div>

          {/* Right Nav */}
          <div className="hidden md:flex items-center gap-1 ml-auto">
            {["For Business", "Log In"].map((label) => (
              <Link
                key={label}
                href={label === "Log In" ? "/dashboard" : "#"}
                className="px-3.5 py-1.5 text-sm font-medium text-[#6B7280] hover:text-[#121212] rounded-full hover:bg-[#F4F7FB] transition-all duration-200"
              >
                {label}
              </Link>
            ))}
            <a
              href="#"
              className="ml-1 px-5 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-semibold transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A73E8]/30 active:translate-y-0"
            >
              Join Free
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden ml-auto p-2 rounded-xl text-[#121212] hover:bg-[#F4F7FB] transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          } bg-white border-t border-[#E2E8F0]`}
      >
        <div className="px-4 py-4 space-y-4">
          <div className="relative w-full">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#818181]"
            />
            <input
              type="text"
              placeholder="Search for anything…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-[#F4F7FB] border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 text-[#121212] placeholder-[#818181]"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <a
                key={c.label}
                href="#"
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F4F7FB] text-sm text-[#121212] hover:text-[#1A73E8] hover:bg-blue-50 transition-colors"
              >
                <span className="text-[#1A73E8]">{c.icon}</span>
                {c.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-2 border-t border-[#E2E8F0]">
            {["For Business", "Log In"].map((l) => (
              <a
                key={l}
                href="#"
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:text-[#121212] hover:bg-[#F4F7FB] transition-colors"
              >
                {l}
              </a>
            ))}
            <a
              href="#"
              className="px-4 py-3 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold text-center transition-all duration-300 hover:bg-[#1558B0]"
            >
              Join Free
            </a>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInDown { animation: fadeInDown 0.18s ease-out both; }
      `}</style>
    </header>
  );
}

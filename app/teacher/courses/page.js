"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorCourses } from "@/lib/services/courseService";
import {
  BookOpen, PlusCircle, Search, LayoutGrid,
  List, Edit2, Eye, Trash2, MoreHorizontal, ChevronRight,
} from "lucide-react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const toImg = (p) => !p ? "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&h=400&fit=crop" : p.startsWith("http") ? p : `${API}/${p.replace(/^\/+/, "")}`;
const mapCourse = (c) => ({
  id: c.id,
  title: c.title,
  description: c.description || "",
  price: parseFloat(c.price || 0),
  status: c.status,
  level: c.level ? c.level[0].toUpperCase() + c.level.slice(1) : "Beginner",
  thumb: toImg(c.thumbnail_url),
});

const STATUS_COLORS = {
  published: "bg-emerald-100 text-emerald-600",
  draft: "bg-slate-100 text-slate-500",
};

const LEVEL_COLORS = {
  Beginner: "bg-emerald-50 text-emerald-600",
  Intermediate: "bg-amber-50 text-amber-600",
  Advanced: "bg-red-50 text-red-500",
};

function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative h-40 overflow-hidden">
        <img src={course.thumb} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
        <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full shadow ${STATUS_COLORS[course.status]}`}>
          {course.status}
        </span>
        <span className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full shadow bg-white ${LEVEL_COLORS[course.level]?.split(" ")[1]}`}>
          {course.level}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-bold text-[#121212] leading-snug line-clamp-2 min-h-[2.5rem]">{course.title}</h3>
        <p className="text-xs text-[#6B7280] line-clamp-2 mt-1">{course.description}</p>
        <p className="text-sm font-extrabold text-[#121212] mt-2">${course.price}</p>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#F4F7FB]">
          {course.status !== "published" && (
            <Link
              href={`/courses/create?edit=${course.id}`}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#F4F7FB] hover:bg-[#1A73E8]/10 text-[#6B7280] hover:text-[#1A73E8] text-xs font-semibold transition-all"
            >
              <Edit2 size={13} /> Edit
            </Link>
          )}
          <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#F4F7FB] hover:bg-[#F4F7FB] text-[#6B7280] text-xs font-semibold transition-all">
            <Eye size={13} /> Preview
          </button>
        </div>
      </div>
    </div>
  );
}

function CourseRow({ course }) {
  return (
    <div className="flex items-center gap-4 px-6 py-4 hover:bg-[#F4F7FB]/60 transition-colors">
      <img src={course.thumb} alt={course.title} className="w-14 h-10 object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#121212] truncate">{course.title}</p>
        <p className="text-[11px] text-[#818181] mt-0.5 truncate">{course.description}</p>
      </div>
      <div className="hidden sm:flex items-center text-xs text-[#6B7280]">
        <span className="font-bold text-[#121212]">${course.price}</span>
      </div>
      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_COLORS[course.status]}`}>
        {course.status}
      </span>
      <div className="flex items-center gap-1">
        {course.status !== "published" && (
          <Link href={`/courses/create?edit=${course.id}`} className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#1A73E8] hover:bg-[#F4F7FB] transition-colors">
            <Edit2 size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function TeacherCoursesPage() {
  const { token } = useAuth();
  const [teacherCourses, setTeacherCourses] = useState([]);
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!token) return;
    getInstructorCourses(token).then((data) => setTeacherCourses(data.map(mapCourse))).catch(() => {});
  }, [token]);

  const filtered = teacherCourses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <DashboardLayout requireRole="teacher">
      <div className="w-full max-w-full mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#121212] tracking-tight">My Courses</h1>
            <p className="text-sm text-[#6B7280] mt-1">Manage and monitor your published and draft courses.</p>
          </div>
          <Link
            href="/courses/create"
            className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A73E8]/30"
          >
            <PlusCircle size={15} />
            Create Course
          </Link>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2">
            {["all", "published", "draft"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all capitalize ${
                  filter === f ? "bg-[#1A73E8] text-white" : "bg-white border border-[#E2E8F0] text-[#6B7280] hover:bg-[#F4F7FB]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 sm:ml-auto">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/25 focus:border-[#1A73E8] transition-all w-48"
              />
            </div>
            <div className="flex items-center bg-white border border-[#E2E8F0] rounded-xl p-1">
              <button onClick={() => setView("grid")} className={`p-1.5 rounded-lg transition-colors ${view === "grid" ? "bg-[#1A73E8] text-white" : "text-[#9CA3AF] hover:text-[#121212]"}`}>
                <LayoutGrid size={16} />
              </button>
              <button onClick={() => setView("list")} className={`p-1.5 rounded-lg transition-colors ${view === "list" ? "bg-[#1A73E8] text-white" : "text-[#9CA3AF] hover:text-[#121212]"}`}>
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-[#E2E8F0]">
            <BookOpen className="w-12 h-12 text-[#D1D5DB] mb-3" />
            <p className="font-bold text-[#121212]">No courses found</p>
            <p className="text-sm text-[#818181] mt-1">Try adjusting your search or filter.</p>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] divide-y divide-[#F4F7FB]">
            {filtered.map((c) => <CourseRow key={c.id} course={c} />)}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

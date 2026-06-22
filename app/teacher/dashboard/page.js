"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorCourses } from "@/lib/services/courseService";
import {
  BookOpen, Users, Star, TrendingUp, MoreHorizontal,
  PlusCircle, ClipboardList, FileEdit, ChevronRight, Eye,
  CheckCircle2, Clock, BarChart3,
} from "lucide-react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const toImg = (p) => !p ? "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=250&fit=crop" : p.startsWith("http") ? p : `${API}/${p.replace(/^\/+/, "")}`;
const mapCourse = (c) => ({
  id: c.id,
  title: c.title,
  students: c.total_enrollments || 0,
  rating: c.avg_rating || null,
  revenue: `$${Math.round((c.total_enrollments || 0) * parseFloat(c.price || 0))}`,
  status: c.status,
  thumb: toImg(c.thumbnail_url),
});

const recentActivity = [
  { type: "enrollment", text: "3 new students enrolled in React & Node.js", time: "2h ago" },
  { type: "quiz", text: "Quiz 'JS Fundamentals' completed by 12 students", time: "5h ago" },
  { type: "assignment", text: "8 submissions for 'Final Project'", time: "1d ago" },
  { type: "review", text: "New 5-star review on Advanced UI/UX", time: "2d ago" },
];

function StatCard({ icon: Icon, iconBg, iconColor, value, label, sub }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        <Icon size={20} className={iconColor} />
      </div>
      <div>
        <p className="text-xs text-[#818181] font-medium">{label}</p>
        <p className="text-2xl font-extrabold text-[#121212] tracking-tight leading-none mt-0.5">{value}</p>
        {sub && <p className="text-[11px] text-[#818181] mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function TeacherDashboardPage() {
  const { user, token } = useAuth();
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    if (!token) return;
    getInstructorCourses(token).then((data) => setMyCourses(data.map(mapCourse))).catch(() => {});
  }, [token]);

  const totalStudents = myCourses.reduce((s, c) => s + c.students, 0);
  const publishedCount = myCourses.filter((c) => c.status === "published").length;
  const rated = myCourses.filter((c) => c.rating);
  const avgRating = rated.length ? (rated.reduce((s, c) => s + c.rating, 0) / rated.length).toFixed(2) : "—";
  const totalRevenue = `$${myCourses.reduce((s, c) => s + parseFloat(c.revenue.slice(1)), 0)}`;

  return (
    <DashboardLayout requireRole="teacher">
      <div className="w-full max-w-full mx-auto space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[#9CA3AF] font-semibold">Teacher Dashboard</p>
                <h1 className="mt-3 text-3xl font-extrabold text-[#121212] tracking-tight">
                  Welcome back, <span className="text-[#1A73E8]">{user?.name?.split(" ")[0]}</span>
                </h1>
                <p className="mt-2 text-sm text-[#6B7280] max-w-2xl">Your instructor workspace is ready. Track course performance, launch new content, and manage activity from one place.</p>
              </div>
              <Link
                href="/courses/create"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1A73E8] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1A73E8]/20 hover:bg-[#1558B0] transition-all duration-200"
              >
                <PlusCircle size={16} />
                New Course
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard icon={BookOpen} iconBg="bg-[#1A73E8]/10" iconColor="text-[#1A73E8]" value={myCourses.length} label="Total Courses" sub={`${publishedCount} published`} />
              <StatCard icon={Users} iconBg="bg-emerald-100" iconColor="text-emerald-600" value={totalStudents} label="Total Students" sub="across all courses" />
              <StatCard icon={Star} iconBg="bg-amber-100" iconColor="text-amber-500" value={avgRating} label="Avg. Rating" sub="from student reviews" />
              <StatCard icon={TrendingUp} iconBg="bg-violet-100" iconColor="text-violet-600" value={totalRevenue} label="Total Revenue" sub="this month" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-[#1A73E8] rounded-3xl p-6 text-white shadow-sm shadow-[#1A73E8]/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-200 font-semibold">Need a quick boost?</p>
                  <h2 className="mt-3 text-2xl font-extrabold">Publish your next lesson</h2>
                  <p className="mt-2 text-sm text-slate-200/80">Keep momentum with fresh content and keep learners coming back.</p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-white/10 grid place-items-center text-white">
                  <PlusCircle size={24} />
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <Link href="/teacher/quizzes/create" className="block rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors">Create Quiz</Link>
                <Link href="/teacher/assignments/create" className="block rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors">Create Assignment</Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md transition-all duration-200">
              <p className="text-sm uppercase tracking-[0.24em] text-[#9CA3AF] font-semibold">Overview</p>
              <h2 className="mt-3 text-xl font-extrabold text-[#121212]">Quick course snapshot</h2>
              <p className="mt-2 text-sm text-[#6B7280]">You can focus on the most important metrics for now; this area will expand as you add more courses and students.</p>
              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl bg-[#F4F7FB] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">Published courses</p>
                  <p className="mt-2 text-2xl font-extrabold text-[#121212]">{publishedCount}</p>
                </div>
                <div className="rounded-2xl bg-[#F4F7FB] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">Total enrollments</p>
                  <p className="mt-2 text-2xl font-extrabold text-[#121212]">{totalStudents}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
          <div className="bg-white rounded-3xl border border-[#E2E8F0] overflow-hidden shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#F4F7FB]">
              <div>
                <h2 className="font-extrabold text-[#121212]">My Courses</h2>
                <p className="text-sm text-[#6B7280] mt-1">A quick view of your most recent course activity.</p>
              </div>
              <Link href="/teacher/courses" className="text-xs font-semibold text-[#1A73E8] hover:text-[#1558B0] inline-flex items-center gap-1">
                View all <ChevronRight size={13} />
              </Link>
            </div>
            <div className="divide-y divide-[#F4F7FB]">
              {myCourses.slice(0, 3).map((course) => (
                <div key={course.id} className="flex flex-col sm:flex-row sm:items-center gap-4 px-6 py-4 hover:bg-[#F4F7FB]/60 transition-colors">
                  <img src={course.thumb} alt={course.title} className="w-full sm:w-32 h-20 object-cover rounded-2xl flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#121212] truncate">{course.title}</p>
                    <p className="text-[11px] text-[#818181] mt-2">{course.students} students enrolled</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {course.rating && <span className="inline-flex items-center gap-1 text-[11px] text-amber-500"><Star size={12} />{course.rating}</span>}
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${course.status === "published" ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>
                      {course.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md transition-all duration-200">
            <h2 className="font-extrabold text-[#121212]">Recent Activity</h2>
            <p className="text-sm text-[#6B7280] mt-1">Latest updates from your teaching activity.</p>
            <div className="mt-5 space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-2xl bg-[#F4F7FB] grid place-items-center text-[#1A73E8] flex-shrink-0">
                    {item.type === "enrollment" && <Users size={16} />}
                    {item.type === "quiz" && <ClipboardList size={16} />}
                    {item.type === "assignment" && <FileEdit size={16} />}
                    {item.type === "review" && <Star size={16} />}
                  </div>
                  <div>
                    <p className="text-sm text-[#121212]">{item.text}</p>
                    <p className="text-[11px] text-[#9CA3AF] mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

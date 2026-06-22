"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getMyEnrollments } from "@/lib/services/enrollmentService";
import {
  Clock,
  FlaskConical,
  CheckCircle2,
  TrendingUp,
  MoreHorizontal,
  Search,
  Users,
  BookOpen,
  Video,
  Star,
  Play,
  ChevronRight,
  Zap,
} from "lucide-react";
import { getCourses } from "@/lib/services/courseService";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const toImg = (p) => !p ? "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop" : p.startsWith("http") ? p : `${API}/${p.replace(/^\/+/, "")}`;
const BADGES = [
  { badge: "Bestseller", badgeColor: "bg-amber-400 text-white", accent: "from-violet-500/20 to-violet-500/5" },
  { badge: "Hot", badgeColor: "bg-red-500 text-white", accent: "from-blue-500/20 to-blue-500/5" },
  { badge: "New", badgeColor: "bg-emerald-500 text-white", accent: "from-cyan-500/20 to-cyan-500/5" },
  { badge: "Trending", badgeColor: "bg-[#1A73E8] text-white", accent: "from-orange-500/20 to-orange-500/5" },
];
const getCourseCategory = (course) => {
  if (!course) return "General";
  if (typeof course.category === "string" && course.category.trim()) return course.category;
  if (course.category?.name) return course.category.name;
  if (Array.isArray(course.categories) && course.categories.length > 0) {
    const first = course.categories[0];
    if (typeof first === "string") return first;
    return first.name || first.title || "General";
  }
  return "General";
};

const mapFeatured = (c, i) => ({
  id: c.id,
  title: c.title,
  description: c.description || c.subtitle || "A concise course overview to help you decide quickly.",
  instructor: c.instructor?.name || "Unknown",
  category: getCourseCategory(c),
  rating: c.avg_rating || 0,
  students: c.total_enrollments || 0,
  hours: c.duration_minutes ? `${Math.round(c.duration_minutes / 60)}h` : "—",
  price: `$${parseFloat(c.price) || 0}`,
  thumb: toImg(c.thumbnail_url),
  ...BADGES[i % BADGES.length],
});

const ICONS = [
  { iconBg: "bg-orange-100", iconColor: "text-orange-500", icon: "✦" },
  { iconBg: "bg-blue-100", iconColor: "text-blue-500", icon: "⚛" },
  { iconBg: "bg-red-100", iconColor: "text-red-500", icon: "▲" },
];
// Backend tracks only active/completed status — no time-spent or lesson counts yet
const mapEnrollment = (e, i) => ({
  id: e.course.id,
  name: e.course.title,
  instructor: e.course.instructor?.name || "Unknown",
  time: "—",
  progress: e.status === "completed" ? 100 : 0,
  completed: e.status === "completed" ? "Done" : "In Progress",
  ...ICONS[i % ICONS.length],
});

function ProgressBar({ pct }) {
  const color =
    pct === 100
      ? "bg-emerald-500"
      : pct >= 70
      ? "bg-[#1A73E8]"
      : pct >= 30
      ? "bg-violet-500"
      : "bg-amber-400";
  return (
    <div className="flex items-center gap-2 min-w-[140px]">
      <div className="flex-1 h-2 bg-[#F4F7FB] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-bold text-[#121212] w-9 text-right">{pct}%</span>
    </div>
  );
}

function StatusBadge({ pct }) {
  if (pct === 100)
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-600">
        <CheckCircle2 size={11} /> Done
      </span>
    );
  if (pct >= 70)
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#1A73E8]/10 text-[#1A73E8]">
        <Play size={10} /> In Progress
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-600">
      <Clock size={10} /> Started
    </span>
  );
}

export default function DashboardPage() {
  const { token, user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [selected, setSelected] = useState([]);
  const [courseSearch, setCourseSearch] = useState("");

  useEffect(() => {
    if (!token) return;
    getMyEnrollments(token).then((data) => setEnrolledCourses(data.map(mapEnrollment))).catch(() => {});
  }, [token]);

  useEffect(() => {
    getCourses("?limit=100").then((data) => setAllCourses(data.items || [])).catch(() => {});
  }, []);

  const featuredCourses = [...allCourses]
    .sort((a, b) => (b.avg_rating || 0) - (a.avg_rating || 0))
    .slice(0, 4)
    .map(mapFeatured);

  // Derived from real course categories — replaces the old hardcoded "Topics" list
  const categories = Object.entries(
    allCourses.reduce((acc, c) => {
      const name = getCourseCategory(c);
      acc[name] = (acc[name] || 0) + 1;
      return acc;
    }, {})
  )
    .map(([label, count]) => ({
      label,
      count,
      pct: Math.round((count / (allCourses.length || 1)) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Derived from real instructors on published courses — replaces the old hardcoded list
  const instructors = Object.values(
    allCourses.reduce((acc, c) => {
      const name = c.instructor?.name;
      if (!name) return acc;
      acc[name] = acc[name] || { name, sub: c.categories?.[0]?.name || "Instructor", courses: 0 };
      acc[name].courses += 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b.courses - a.courses)
    .slice(0, 3);

  const toggleAll = () =>
    setSelected(selected.length === enrolledCourses.length ? [] : enrolledCourses.map((c) => c.id));
  const toggleOne = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const filtered = enrolledCourses.filter((c) =>
    c.name.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const completedCourses = enrolledCourses.filter((c) => c.progress === 100).length;
  const averageProgress = enrolledCourses.length
    ? Math.round(enrolledCourses.reduce((sum, c) => sum + c.progress, 0) / enrolledCourses.length)
    : 0;
  const averageRating = featuredCourses.length
    ? (featuredCourses.reduce((sum, c) => sum + c.rating, 0) / featuredCourses.length).toFixed(1)
    : "0.0";
  const goalText = completedCourses >= 3 ? "You’ve hit this week’s goal" : "Complete 3 more lessons";

  const statCards = [
    {
      title: "Active Courses",
      value: filtered.length,
      subtitle: "Courses in progress",
      icon: <BookOpen size={18} />,
      color: "bg-[#E8F0FE]",
      iconColor: "text-[#1A73E8]",
    },
    {
      title: "Average Progress",
      value: `${averageProgress}%`,
      subtitle: "Across enrolled courses",
      icon: <TrendingUp size={18} />,
      color: "bg-[#EFF6FF]",
      iconColor: "text-[#2563EB]",
    },
    {
      title: "Completed",
      value: completedCourses,
      subtitle: "Finished courses",
      icon: <CheckCircle2 size={18} />,
      color: "bg-[#ECFDF5]",
      iconColor: "text-[#10B981]",
    },
    {
      title: "Avg Rating",
      value: averageRating,
      subtitle: "Top featured courses",
      icon: <Star size={18} />,
      color: "bg-[#FEF3C7]",
      iconColor: "text-[#D97706]",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-4">

        {/* Welcome */}
        <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
          <div className="bg-gradient-to-r from-[#1A73E8]/10 via-[#E0F2FE]/40 to-transparent rounded-3xl border border-[#E8F0FF] p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#1A73E8]">Welcome back</p>
                <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                  {user?.name ? `Welcome back, ${user.name.split(" ")[0]}` : "Welcome back"} <span className="text-[#1A73E8]">👋</span>
                </h1>
                <p className="mt-3 text-sm text-[#475569] max-w-2xl">
                  Your learning dashboard is up to date. Explore your active courses, check your progress, and discover top-rated recommendations.
                </p>
              </div>
              <div className="rounded-3xl bg-white/90 px-4 py-3 border border-[#E8F0FF] shadow-sm flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#1A73E8] text-white grid place-items-center">
                  <Zap size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#64748B]">Next milestone</p>
                  <p className="text-sm font-semibold text-[#0F172A]">Complete 3 more lessons</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {statCards.map((item) => (
              <div key={item.title} className="rounded-3xl border border-[#E8F0FF] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-center justify-between gap-4">
                  <div className={`rounded-2xl p-3 ${item.color}`}>
                    <span className={`${item.iconColor}`}>{item.icon}</span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#94A3B8]">{item.title}</span>
                </div>
                <div className="mt-6">
                  <p className="text-3xl font-extrabold text-[#0F172A]">{item.value}</p>
                  <p className="mt-2 text-sm text-[#64748B]">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E2E8F0] p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-[#121212]">Courses by Category</h2>
              <button className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#121212] hover:bg-[#F4F7FB] transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
            <div className="space-y-4">
              {categories.length === 0 ? (
              <p className="text-sm text-slate-500">No category data available yet.</p>
            ) : (
              categories.map((t, i) => (
                <div key={t.label} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#111827]">{t.label}</span>
                    <span className="text-xs font-semibold text-slate-500">{t.count} course{t.count > 1 ? "s" : ""}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F4F7FB] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${["bg-blue-500", "bg-cyan-500", "bg-emerald-500", "bg-violet-500", "bg-amber-400"][i % 5]} transition-all duration-700`}
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              ))
            )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-[#121212]">Popular Instructors</h2>
              <button className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#121212] hover:bg-[#F4F7FB] transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
            <div className="space-y-4">
              {instructors.map((inst) => (
                <div key={inst.name} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1A73E8]/10 flex items-center justify-center flex-shrink-0 text-[#1A73E8] font-bold text-sm">
                    {inst.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#121212] truncate">{inst.name}</p>
                    <p className="text-[11px] text-[#818181] truncate">{inst.sub}</p>
                  </div>
                  <span className="text-xs font-bold text-[#1A73E8] flex-shrink-0">{inst.courses}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Featured Courses */}
        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap size={16} className="text-[#1A73E8]" />
                <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest">Featured</span>
              </div>
              <h2 className="text-lg font-extrabold text-[#121212] tracking-tight">Top Courses This Week</h2>
            </div>
            <a href="#" className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A73E8] hover:text-[#1558B0] transition-colors">
              View all <ChevronRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {featuredCourses.map((course) => (
              <Link
                key={course.id}
                href={`/CoursesDetails/${course.id}`}
                className="group overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={course.thumb}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${course.accent}`} />
                  <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full ${course.badgeColor}`}>
                    {course.badge}
                  </span>
                  <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold text-[#1A73E8]">
                    {course.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-bold text-[#121212] leading-snug mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-[12px] text-[#475569] mb-3 line-clamp-3">{course.description}</p>
                  <p className="text-[11px] text-[#64748B] mb-4">{course.instructor}</p>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] text-[#475569]">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      <span>{course.rating}</span>
                    </div>
                    <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#0F172A]">{course.price}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#64748B]">
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{course.hours}</span>
                    </div>
                    <span>{course.students} students</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Courses You Are Taking */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-5 border-b border-[#E2E8F0]">
            <h2 className="text-base font-extrabold text-[#121212]">Course you are taking</h2>
            <div className="relative w-full sm:w-56">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                type="text"
                placeholder="Search Course"
                className="w-full pl-8 pr-3 py-2 text-sm bg-[#F4F7FB] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/25 focus:border-[#1A73E8] text-[#121212] placeholder-[#9CA3AF] transition-all"
              />
            </div>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F4F7FB]">
                  <th className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.length === enrolledCourses.length}
                      onChange={toggleAll}
                      className="w-4 h-4 rounded border-[#D1D5DB] accent-[#1A73E8] cursor-pointer"
                    />
                  </th>
                  {["Course Name", "Time", "Progress", "Status"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F7FB]">
                {filtered.map((course) => (
                  <tr
                    key={course.id}
                    onClick={() => window.location.assign(`/learn/${course.id}`)}
                    className={`cursor-pointer hover:bg-[#F4F7FB]/60 transition-colors duration-150 ${selected.includes(course.id) ? "bg-[#EBF3FD]" : ""}`}
                  >
                    <td className="px-4 py-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selected.includes(course.id)}
                        onChange={() => toggleOne(course.id)}
                        className="w-4 h-4 rounded border-[#D1D5DB] accent-[#1A73E8] cursor-pointer"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base font-bold ${course.iconBg} ${course.iconColor}`}>
                          {course.icon}
                        </div>
                        <div>
                          <p className="font-semibold text-[#121212] text-sm leading-tight">{course.name}</p>
                          <p className="text-[11px] text-[#818181] mt-0.5">{course.instructor}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-[#6B7280] whitespace-nowrap">{course.time}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1">
                        <ProgressBar pct={course.progress} />
                        <span className="text-[11px] text-[#818181]">{course.completed} lessons</span>
                      </div>
                    </td>
                    {/* <td className="px-4 py-4">
                      <div className="flex items-center gap-3 text-[#6B7280]">
                        <span className="flex items-center gap-1 text-xs"><Users size={12} className="text-[#9CA3AF]" />{course.students}</span>
                        <span className="flex items-center gap-1 text-xs"><BookOpen size={12} className="text-[#9CA3AF]" />{course.lessons}</span>
                        <span className="flex items-center gap-1 text-xs"><Video size={12} className="text-[#9CA3AF]" />{course.videos}</span>
                      </div>
                    </td> */}
                    <td className="px-4 py-4"><StatusBadge pct={course.progress} /></td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-[#818181]">
                      No courses match &ldquo;{courseSearch}&rdquo;
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-[#F4F7FB]">
            {filtered.map((course) => (
              <div key={course.id} onClick={() => window.location.assign(`/learn/${course.id}`)} className="px-4 py-4 space-y-3 cursor-pointer active:bg-[#F4F7FB]/60">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base font-bold ${course.iconBg} ${course.iconColor}`}>
                    {course.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#121212] text-sm truncate">{course.name}</p>
                    <p className="text-[11px] text-[#818181]">{course.instructor}</p>
                  </div>
                  <StatusBadge pct={course.progress} />
                </div>
                <ProgressBar pct={course.progress} />
                {/* <div className="flex items-center gap-4 text-xs text-[#818181]">
                  <span className="flex items-center gap-1"><Clock size={11} />{course.time}</span>
                  <span className="flex items-center gap-1"><Users size={11} />{course.students}</span>
                  <span className="flex items-center gap-1"><BookOpen size={11} />{course.lessons}</span>
                </div> */}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between px-6 py-4 border-t border-[#E2E8F0]">
            <p className="text-xs text-[#818181]">
              Showing <span className="font-semibold text-[#121212]">{filtered.length}</span> of{" "}
              <span className="font-semibold text-[#121212]">{enrolledCourses.length}</span> courses
            </p>
            <a href="#" className="flex items-center gap-1 text-xs font-semibold text-[#1A73E8] hover:text-[#1558B0] transition-colors">
              View all courses <ChevronRight size={13} />
            </a>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

                  "use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  PlayCircle,
  Trophy,
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  PlayCircle as PlayIcon,
  CheckCircle2,
  Circle,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getMyEnrollments } from "@/lib/services/enrollmentService";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const toImg = (p) => !p ? "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&h=400&fit=crop" : p.startsWith("http") ? p : `${API}/${p.replace(/^\/+/, "")}`;
// Backend only tracks active/completed/refunded — no per-lesson progress %
const mapEnrollment = (e) => ({
  id: e.course.id,
  title: e.course.title,
  image: toImg(e.course.thumbnail_url),
  status: e.status === "completed" ? "completed" : "in-progress",
  level: e.course.level ? e.course.level[0].toUpperCase() + e.course.level.slice(1) : "Beginner",
  progress: e.status === "completed" ? 100 : 0,
});


const STATUS_CONFIG = {
  "in-progress": {
    label: "In Progress",
    badgeClass: "bg-[#1A73E8] text-white",
    icon: PlayIcon,
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-emerald-500 text-white",
    icon: CheckCircle2,
  },
  "not-started": {
    label: "Not Started",
    badgeClass: "bg-slate-600 text-white",
    icon: Circle,
  },
};

const levelColors = {
  Beginner: "bg-white text-emerald-600",
  Intermediate: "bg-white text-amber-600",
  Advanced: "bg-white text-red-500",
};

function StatCard({ icon: Icon, iconBg, iconColor, value, label }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}>
        <Icon size={20} className={iconColor} />
      </div>
      <div>
        <p className="text-2xl font-extrabold text-[#121212] leading-none">{value}</p>
        <p className="text-sm text-slate-500 mt-1">{label}</p>
      </div>
    </div>
  );
}

function FilterTab({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
        active
          ? "bg-[#1A73E8] text-white shadow-sm"
          : "bg-slate-50 border border-slate-200 text-slate-500"
      }`}
    >
      {label}
      <span
        className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center ${
          active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function CourseCard({ course, view }) {
  const router = useRouter();
  const status = STATUS_CONFIG[course.status];
  const StatusIcon = status.icon;

  const goToPlayer = () => router.push(`/learn/${course.id}`);

  if (view === "list") {
    return (
      <div
        onClick={goToPlayer}
        className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex items-center gap-4 p-3"
      >
        <div className="relative w-32 h-20 sm:w-40 sm:h-24 rounded-xl overflow-hidden shrink-0">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-[#121212] text-sm leading-snug line-clamp-1 group-hover:text-[#1A73E8] transition-colors">
            {course.title}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <span className={`flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${status.badgeClass}`}>
              <StatusIcon size={11} />
              {status.label}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full border border-slate-200 text-slate-500">
              {course.level}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={goToPlayer}
      className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* gradient for badge legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

        <span className={`absolute top-3 left-3 flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full shadow ${status.badgeClass}`}>
          <StatusIcon size={12} />
          {status.label}
        </span>
        <span className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full shadow ${levelColors[course.level]}`}>
          {course.level}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-[#121212] text-sm leading-snug line-clamp-2 group-hover:text-[#1A73E8] transition-colors min-h-[2.5rem]">
          {course.title}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToPlayer();
          }}
          className="mt-3 w-full flex items-center justify-center gap-1.5 bg-slate-50 group-hover:bg-[#1A73E8] text-[#121212] group-hover:text-white text-sm font-semibold py-2 rounded-lg transition-all duration-200"
        >
          <PlayCircle size={15} />
          {course.status === "completed"
            ? "Review Course"
            : course.status === "not-started"
            ? "Start Course"
            : "Continue Learning"}
        </button>
      </div>
    </div>
  );
}

export default function MyCoursesPage() {
  const { token } = useAuth();
  const [myCourses, setMyCourses] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");

  useEffect(() => {
    if (!token) return;
    getMyEnrollments(token).then((data) => setMyCourses(data.map(mapEnrollment))).catch(() => {});
  }, [token]);

  const counts = {
    all: myCourses.length,
    "in-progress": myCourses.filter((c) => c.status === "in-progress").length,
    completed: myCourses.filter((c) => c.status === "completed").length,
    "not-started": myCourses.filter((c) => c.status === "not-started").length,
  };

  const totalHoursLearned = 40; // swap with real aggregate

  const filtered = myCourses.filter((c) => {
    const matchesFilter = activeFilter === "all" || c.status === activeFilter;
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <DashboardLayout>

    <div className="w-full">
      <div className="mb-6">
        <h1 className="mt-3 text-2xl font-bold font-sans tracking-tight text-[#121212]">My Courses</h1>
        <p className="text-sm text-slate-500 mt-1">
          Track your learning progress and continue where you left off.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard
          icon={BookOpen}
          iconBg="bg-blue-50"
          iconColor="text-[#1A73E8]"
          value={counts.all}
          label="Enrolled Courses"
        />
        <StatCard
          icon={PlayCircle}
          iconBg="bg-amber-50"
          iconColor="text-amber-500"
          value={counts["in-progress"]}
          label="In Progress"
        />
        <StatCard
          icon={Trophy}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-500"
          value={counts.completed}
          label={`Completed · ${totalHoursLearned}h learned`}
        />
      </div>

      {/* Filter bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-6">
        <div className="flex items-center gap-2 pb-1 lg:pb-0">
          <FilterTab
            label="All Courses"
            count={counts.all}
            active={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
          />
          <FilterTab
            label="In Progress"
            count={counts["in-progress"]}
            active={activeFilter === "in-progress"}
            onClick={() => setActiveFilter("in-progress")}
          />
          <FilterTab
            label="Completed"
            count={counts.completed}
            active={activeFilter === "completed"}
            onClick={() => setActiveFilter("completed")}
          />
          <FilterTab
            label="Not Started"
            count={counts["not-started"]}
            active={activeFilter === "not-started"}
            onClick={() => setActiveFilter("not-started")}
          />
        </div>

        <div className="flex items-center gap-2 lg:ml-auto">
          <div className="relative flex-1 lg:flex-none">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full lg:w-56 pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all"
            />
          </div>
{/* 
          <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-[#121212] hover:bg-slate-50 transition-colors shrink-0">
            <SlidersHorizontal size={15} />
            Filter
          </button> */}

          <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shrink-0">
            <button
              onClick={() => setView("grid")}
              className={`p-1.5 rounded-lg transition-colors ${
                view === "grid" ? "bg-[#1A73E8] text-white" : "text-slate-400 hover:text-[#121212]"
              }`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-1.5 rounded-lg transition-colors ${
                view === "list" ? "bg-[#1A73E8] text-white" : "text-slate-400 hover:text-[#121212]"
              }`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Courses grid/list */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-slate-100">
          <BookOpen className="w-12 h-12 text-slate-300 mb-3" />
          <h3 className="text-lg font-bold text-[#121212]">No courses found</h3>
          <p className="text-slate-500 text-sm mt-1">Try a different filter or search term.</p>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} view="grid" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} view="list" />
          ))}
        </div>
      )}
    </div>
    </DashboardLayout>
  );
}
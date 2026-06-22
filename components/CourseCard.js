"use client";

import { useRouter } from "next/navigation";
import { Star, Clock, Users } from "lucide-react";

const badgeColors = {
  Bestseller: "bg-amber-500",
  Hot: "bg-red-500",
  New: "bg-emerald-500",
  Trending: "bg-[#1A73E8]",
};

export default function CourseCard({ course }) {
  const router = useRouter();
  const handleNavigate = () => router.push(`/CoursesDetails/${course.id}`);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleNavigate}
      onKeyDown={(event) => event.key === "Enter" && handleNavigate()}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {course.badge && (
          <span
            className={`absolute top-3 left-3 ${badgeColors[course.badge] || "bg-slate-600"} text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow`}
          >
            {course.badge}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-wide">
          {course.category}
        </span>
        <h3 className="mt-1 font-bold text-[#121212] text-base leading-snug line-clamp-2 group-hover:text-[#1A73E8] transition-colors">
          {course.title}
        </h3>
        <p className="mt-1.5 text-sm text-slate-500 line-clamp-2">
          {course.description}
        </p>
        <p className="mt-2 text-sm text-slate-600 font-medium">{course.instructor}</p>

        <div className="mt-3 flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1 font-semibold text-[#121212]">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            {course.rating}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {(course.students / 1000).toFixed(1)}k
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {course.duration}h
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-lg font-extrabold text-[#121212]">${course.price}</span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handleNavigate();
            }}
            className="bg-[#1A73E8] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1558b0] active:scale-95 transition-all duration-200"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}
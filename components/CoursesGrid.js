import CourseCard from "./CourseCard";
import { BookX } from "lucide-react";

export default function CoursesGrid({ courses }) {
  if (courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-slate-100">
        <BookX className="w-12 h-12 text-slate-300 mb-3" />
        <h3 className="text-lg font-bold text-[#121212]">No courses found</h3>
        <p className="text-slate-500 text-sm mt-1">
          Try adjusting your filters or search term.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
      {courses.map((course, i) => (
        <div
          key={course.id}
          className="animate-fade-up"
          style={{ animationDelay: `${i * 0.05}s` }}
        >
          <CourseCard course={course} />
        </div>
      ))}
    </div>
  );
}
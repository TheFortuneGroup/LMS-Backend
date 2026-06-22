"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import CourseCard from "./CourseCard";

export default function FeaturedCarousel({ courses = [] }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="animate-fade-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#1A73E8]" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#121212]">
            Featured Courses
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-[#1A73E8] hover:text-white hover:border-[#1A73E8] transition-all duration-200 active:scale-90"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-[#1A73E8] hover:text-white hover:border-[#1A73E8] transition-all duration-200 active:scale-90"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
      >
        {courses.map((course) => (
          <div
            key={course.id}
            className="w-[320px] sm:w-[360px] snap-start"
          >
            <CourseCard course={course} />
          </div>
        ))}
      </div>
    </section>
  );
}
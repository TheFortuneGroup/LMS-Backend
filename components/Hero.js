import { Search, ArrowRight } from "lucide-react";
import { stats } from "@/data/courses";

export default function Hero({ searchTerm, setSearchTerm }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1A73E8] via-[#3B82F6] to-[#60A5FA] rounded-2xl px-4 sm:px-8 py-8 sm:py-8 animate-fade-up">
      <div className="absolute -top-20 -right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-3xl">
        <span className="inline-block bg-white/15 text-white text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full">
          Skillify Academy
        </span>
        <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
          Learn New Skills,
          <br /> Build Your Future
        </h1>
        <p className="mt-4 text-white/85 text-sm sm:text-base max-w-xl">
          Explore 1,200+ expert-led courses in design, development, data
          science, cloud and more. Learn at your own pace, anytime, anywhere.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search courses, instructors, topics..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-[#121212] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
            />
          </div>
          <button className="flex items-center justify-center gap-2 bg-[#121212] text-white font-semibold px-6 py-3 rounded-xl hover:bg-black active:scale-95 transition-all duration-200 shadow-lg">
            Browse Courses
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</p>
              <p className="text-white/75 text-xs sm:text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
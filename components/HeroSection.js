"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, ArrowRight, Star, Users, BookOpen, TrendingUp, Zap, Award } from "lucide-react";

const partners = [
  { name: "Google", abbr: "G" },
  { name: "Microsoft", abbr: "MS" },
  { name: "Amazon", abbr: "A" },
  { name: "IBM", abbr: "IBM" },
  { name: "Stanford", abbr: "Su" },
  { name: "Duke", abbr: "Du" },
  { name: "MIT", abbr: "MIT" },
  { name: "Penn", abbr: "↑U" },
];

const pills = ["Data Science", "AI & Machine Learning", "Cloud Engineering", "UX Design", "Business Analytics"];

export default function HeroSection() {
  const [query, setQuery] = useState("");

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative bg-white pt-[68px] overflow-hidden">
        {/* Decorative blurred blobs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-20 w-[520px] h-[520px] rounded-full bg-[#1A73E8]/6 blur-[90px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 -left-20 w-[360px] h-[360px] rounded-full bg-[#0D4185]/5 blur-[80px]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
            {/* ── Left ── */}
            <div className="flex flex-col items-start">
              {/* Badge */}
              <div className="flex items-center gap-2 bg-[#121212] text-[#F5F5F5] text-xs font-semibold px-4 py-1.5 rounded-full mb-6 w-fit shadow-lg">
                <Zap size={12} className="text-[#1A73E8]" />
                Trusted by 70M+ learners worldwide
              </div>

              <h1 className="text-[2.8rem] sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#121212] leading-[1.08] tracking-tight mb-5">
                Your Fastest<br />
                Path to{" "}
                <span className="relative inline-block">
                  <span className="text-[#1A73E8]">Career</span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    viewBox="0 0 160 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.5 C40 2.5, 120 2.5, 158 7.5"
                      stroke="#1A73E8"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.4"
                    />
                  </svg>
                </span>{" "}
                Success
              </h1>

              <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed mb-8 max-w-[460px]">
                Build in-demand skills with expert-led courses, industry certificates,
                and recognized degrees from the world's top universities.
              </p>

              {/* Search Box */}
              <div className="w-full max-w-[480px] mb-6">
                <div className="flex items-center gap-2 bg-[#F4F7FB] border border-[#E2E8F0] rounded-2xl p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-[#1A73E8]/25 focus-within:border-[#1A73E8] transition-all duration-200">
                  <Search size={16} className="ml-2.5 text-[#818181] flex-shrink-0" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    type="text"
                    placeholder="Search courses, skills, or certifications…"
                    className="flex-1 bg-transparent text-sm text-[#121212] placeholder-[#818181] focus:outline-none py-1.5"
                  />
                  <button className="px-4 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-semibold flex items-center gap-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#1A73E8]/30 active:translate-y-0 flex-shrink-0">
                    Search
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Quick Pills */}
              <div className="flex flex-wrap gap-2 mb-10">
                {pills.map((p) => (
                  <button
                    key={p}
                    className="text-xs font-medium px-3.5 py-1.5 rounded-full border border-[#E2E8F0] bg-white text-[#6B7280] hover:border-[#1A73E8] hover:text-[#1A73E8] hover:bg-blue-50 transition-all duration-200"
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Social proof row */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80",
                    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=60&q=80",
                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80",
                  ].map((src, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-sm"
                    >
                      <Image src={src} alt="" width={32} height={32} className="object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm font-bold text-[#121212] ml-1">4.9</span>
                  </div>
                  <p className="text-xs text-[#818181]">from 2M+ reviews</p>
                </div>
              </div>
            </div>

            {/* ── Right: Floating visual ── */}
            <div className="relative hidden lg:flex items-center justify-center h-[540px]">
              {/* Main image */}
              <div className="relative w-[380px] h-[440px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=85"
                  alt="Students learning"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D4185]/30 via-transparent to-transparent" />
              </div>

              {/* Floating card: Completion */}
              <div className="absolute top-8 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-[#E2E8F0] animate-floatSlow w-52">
                <div className="w-10 h-10 rounded-xl bg-[#1A73E8]/10 flex items-center justify-center flex-shrink-0">
                  <Award size={18} className="text-[#1A73E8]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#121212]">Course Completed!</p>
                  <p className="text-[11px] text-[#818181]">Python for Data Science</p>
                </div>
              </div>

              {/* Floating card: Stat */}
              <div className="absolute bottom-16 -left-8 bg-white rounded-2xl shadow-xl p-4 border border-[#E2E8F0] animate-floatSlow2 w-44">
                <p className="text-2xl font-extrabold text-[#0D4185]">87%</p>
                <p className="text-xs text-[#6B7280] leading-snug mt-0.5">
                  report a career benefit after completion
                </p>
              </div>

              {/* Floating card: Active learners */}
              <div className="absolute top-12 -right-6 bg-[#0D4185] text-white rounded-2xl shadow-xl p-4 border border-[#0D4185] animate-floatSlow w-40">
                <div className="flex items-center gap-2 mb-1">
                  <Users size={14} />
                  <span className="text-xs font-semibold">Active Now</span>
                </div>
                <p className="text-2xl font-extrabold">3.9K+</p>
                <p className="text-[11px] opacity-70">learners online</p>
              </div>

              {/* Floating card: Rating bottom right */}
              <div className="absolute bottom-10 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-[#E2E8F0] animate-floatSlow2 flex items-center gap-2.5">
                <BookOpen size={16} className="text-[#1A73E8]" />
                <div>
                  <p className="text-xs font-bold text-[#121212]">3,900+ Courses</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partners marquee strip */}
        <div className="border-t border-[#E2E8F0] bg-[#F4F7FB] py-5 overflow-hidden">
          <p className="text-center text-xs font-semibold text-[#818181] uppercase tracking-widest mb-4">
            Powered by the world&apos;s leading institutions
          </p>
          <div className="flex items-center gap-12 animate-marquee whitespace-nowrap px-8">
            {[...partners, ...partners].map((p, i) => (
              <span
                key={i}
                className="text-sm font-bold text-[#6B7280]/60 hover:text-[#0D4185] transition-colors duration-200 cursor-pointer flex-shrink-0"
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .animate-marquee { animation: marquee 22s linear infinite; }
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
          }
          @keyframes floatSlow2 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
          }
          .animate-floatSlow { animation: floatSlow 5s ease-in-out infinite; }
          .animate-floatSlow2 { animation: floatSlow2 7s ease-in-out infinite; }
        `}</style>
      </section>
    </>
  );
}

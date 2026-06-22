"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Zap,
  GraduationCap,
  Building2,
  Laptop,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Shield,
  Clock,
  PlayCircle,
} from "lucide-react";

const goals = [
  {
    icon: <Laptop size={22} />,
    title: "Learn In-Demand Skills",
    desc: "Business Analytics, Python, Cloud, Graphic Design, and a hundred more skills taught by world experts.",
    tag: "Most Popular",
    color: "from-[#1A73E8]/10 to-[#1A73E8]/5",
    accent: "#1A73E8",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Accelerate Your Career",
    desc: "Land roles in Data Science, Cloud Engineering, AI, and more with job-ready professional certificates.",
    tag: "High Demand",
    color: "from-[#0D4185]/10 to-[#0D4185]/5",
    accent: "#0D4185",
  },
  {
    icon: <GraduationCap size={22} />,
    title: "Earn a Degree",
    desc: "Complete an accredited online degree from a top university at a breakthrough price, 100% remote.",
    tag: "20+ Programs",
    color: "from-[#1A73E8]/10 to-transparent",
    accent: "#1A73E8",
  },
  {
    icon: <Building2 size={22} />,
    title: "Upskill Your Team",
    desc: "Enterprise-grade training and development for organizations of any size. Measurable ROI guaranteed.",
    tag: "For Teams",
    color: "from-[#0D4185]/10 to-transparent",
    accent: "#0D4185",
  },
];

const features = [
  {
    badge: "Top Quality",
    badgeColor: "bg-[#1A73E8]/10 text-[#1A73E8]",
    heading: "Learn from the world's best universities & companies",
    body: "Stream expert-led video courses on-demand. Access live sessions, mentorship, and a global peer community across Business, Computer Science, Data Science, Language Learning, and more.",
    bullets: ["Expert instructors from top 100 universities", "Updated curriculum twice a year", "Subtitles in 30+ languages"],
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=85",
    reverse: false,
  },
  {
    badge: "Applied Learning",
    badgeColor: "bg-[#0D4185]/10 text-[#0D4185]",
    heading: "Master skills through hands-on, real-world projects",
    body: "Move beyond theory with quizzes, capstone projects, and peer-reviewed assignments designed to simulate real job tasks. Get constructive feedback from a community of 70M+ learners.",
    bullets: ["Graded coding assignments & quizzes", "Portfolio-ready capstone projects", "Peer & mentor feedback loops"],
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=85",
    reverse: true,
  },
  {
    badge: "Shareable Credentials",
    badgeColor: "bg-[#1A73E8]/10 text-[#1A73E8]",
    heading: "Earn credentials employers actually recognize",
    body: "Add your Skillify certificate, Professional Certificate, or MasterTrack™ badge directly to your LinkedIn profile. Verifiable, trusted by 2,400+ companies worldwide.",
    bullets: ["LinkedIn & CV ready in one click", "Verified by blockchain technology", "Recognized by Fortune 500 companies"],
    img: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=800&q=85",
    reverse: false,
  },
];

const stats = [
  { value: "3,900+", label: "Courses & Specializations", icon: <Laptop size={20} className="text-[#1A73E8]" /> },
  { value: "20+", label: "Degree Programs", icon: <GraduationCap size={20} className="text-[#1A73E8]" /> },
  { value: "13+", label: "Professional Certificates", icon: <Shield size={20} className="text-[#1A73E8]" /> },
  { value: "70M+", label: "Global Learners", icon: <Building2 size={20} className="text-[#1A73E8]" /> },
];

export default function FeatureSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      {/* ── Goals Grid ─────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold text-[#1A73E8] uppercase tracking-[0.15em] bg-[#1A73E8]/10 px-4 py-1.5 rounded-full mb-4">
              What You Can Achieve
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121212] tracking-tight">
              Every Goal. One Platform.
            </h2>
            <p className="mt-4 text-[#6B7280] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              From a first course to a full degree — Skillify meets you wherever you are.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {goals.map((g, i) => (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`relative bg-white border rounded-2xl p-6 cursor-pointer transition-all duration-300 ease-in-out group overflow-hidden ${
                  hovered === i
                    ? "border-[#1A73E8] shadow-xl shadow-[#1A73E8]/10 -translate-y-1.5"
                    : "border-[#E2E8F0] shadow-sm hover:shadow-md"
                }`}
              >
                {/* background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${g.color} transition-opacity duration-300 ${
                    hovered === i ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div className="relative z-10">
                  {/* Tag badge */}
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#818181] border border-[#E2E8F0] px-2.5 py-0.5 rounded-full mb-4 bg-white">
                    {g.tag}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                    style={{
                      backgroundColor: hovered === i ? g.accent : "#F4F7FB",
                      color: hovered === i ? "#fff" : g.accent,
                    }}
                  >
                    {g.icon}
                  </div>

                  <h3 className="font-bold text-[#121212] text-base leading-snug mb-2">{g.title}</h3>
                  <p className="text-sm text-[#818181] leading-relaxed">{g.desc}</p>

                  {/* Arrow that slides in */}
                  <div
                    className={`mt-4 flex items-center gap-1 text-sm font-semibold text-[#1A73E8] transition-all duration-300 ${
                      hovered === i ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                    }`}
                  >
                    Explore <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Outcomes Dark Banner ────────────────────────────── */}
      <section className="bg-[#0D4185] relative overflow-hidden py-20 lg:py-28">
        {/* Abstract grid texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-[#1A73E8]/20 blur-[100px]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image collage */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl overflow-hidden shadow-2xl col-span-2">
                <Image
                  src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&q=85"
                  alt="Team collaboration"
                  width={800}
                  height={320}
                  className="object-cover w-full h-44 sm:h-56"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&q=85"
                  alt="Professional"
                  width={400}
                  height={240}
                  className="object-cover w-full h-32 sm:h-36"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=85"
                  alt="Student"
                  width={400}
                  height={240}
                  className="object-cover w-full h-32 sm:h-36"
                />
              </div>
            </div>

            {/* Text */}
            <div className="text-white">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#1A73E8] bg-[#1A73E8]/20 px-4 py-1.5 rounded-full mb-5">
                Learner Outcomes
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-tight tracking-tight mb-5">
                Real results from real learners on Skillify
              </h2>
              <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-white/10">
                <Zap size={20} className="text-[#1A73E8] flex-shrink-0 mt-0.5" />
                <p className="text-base text-blue-100 leading-relaxed">
                  <span className="font-bold text-white">87% of learners</span> report a career benefit
                  — a promotion, raise, or new job — within 12 months of completing a program.
                </p>
              </div>
              <p className="text-xs text-blue-300 italic mb-8">— Skillify Learner Outcomes Survey, 2024</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="px-6 py-3 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A73E8]/40"
                >
                  Start Learning Free
                </a>
                <a
                  href="#"
                  className="px-6 py-3 rounded-xl border border-white/30 text-white hover:bg-white/10 text-sm font-semibold transition-all duration-200 backdrop-blur-sm"
                >
                  Skillify for Business →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ─────────────────────────────────────── */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-x-0 lg:divide-x divide-[#E2E8F0]">
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center px-4 py-2 group">
                <div className="w-10 h-10 rounded-xl bg-[#F4F7FB] flex items-center justify-center mb-3 group-hover:bg-[#1A73E8]/10 transition-colors duration-200">
                  {s.icon}
                </div>
                <span className="text-3xl font-extrabold text-[#0D4185] tracking-tight">{s.value}</span>
                <span className="text-xs text-[#818181] mt-1 font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Rows ─────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
          {features.map((f, i) => (
            <div
              key={i}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                f.reverse ? "lg:flex lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="relative group">
                <div className="absolute -inset-4 rounded-3xl bg-[#1A73E8]/5 -z-10 group-hover:bg-[#1A73E8]/10 transition-colors duration-500" />
                <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5">
                  <Image
                    src={f.img}
                    alt={f.heading}
                    width={720}
                    height={440}
                    className="object-cover w-full h-64 sm:h-80 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                {/* Play badge */}
                <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2.5 border border-[#E2E8F0]">
                  <PlayCircle size={18} className="text-[#1A73E8]" />
                  <div>
                    <p className="text-xs font-bold text-[#121212]">Watch Preview</p>
                    <p className="text-[10px] text-[#818181]">2 min intro</p>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div>
                <span
                  className={`inline-block text-xs font-bold uppercase tracking-[0.15em] px-3.5 py-1.5 rounded-full mb-5 ${f.badgeColor}`}
                >
                  {f.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-[#121212] tracking-tight leading-tight mb-4">
                  {f.heading}
                </h3>
                <p className="text-[#6B7280] text-base leading-relaxed mb-6">{f.body}</p>
                <ul className="space-y-3 mb-8">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-[#121212]">
                      <CheckCircle2 size={16} className="text-[#1A73E8] flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A73E8]/30"
                >
                  Explore Courses <ArrowRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

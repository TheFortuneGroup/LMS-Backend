"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight, ArrowRight, Building2 } from "lucide-react";

const testimonials = [
  {
    name: "Julio Ramirez",
    role: "Full-Stack Developer",
    company: "Freelance, Chile",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    quote:
      "Skillify completely changed my trajectory. Within 6 months of finishing the Web Development path, I was billing international clients. The quality of instruction is simply unmatched.",
    course: "Full-Stack Web Development",
    stars: 5,
  },
  {
    name: "Kara Adkins",
    role: "MBA Graduate",
    company: "University of Illinois",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80",
    quote:
      "The online MBA is the real deal. Rigorous, flexible, and taught by the same faculty as the on-campus program. It's genuinely the best investment I've ever made in myself.",
    course: "MBA — Business Analytics",
    stars: 5,
  },
  {
    name: "Mirela Ionescu",
    role: "Data Scientist",
    company: "IBM, Romania",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=120&q=80",
    quote:
      "The IBM Data Science certificate taught me to think like a practitioner, not just a student. The hands-on projects gave me a portfolio that got me hired before I even graduated.",
    course: "IBM Data Science Professional",
    stars: 5,
  },
  {
    name: "Arjun Mehta",
    role: "Cloud Architect",
    company: "AWS, India",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
    quote:
      "I cleared three AWS certifications after the Skillify Cloud Engineering path. The practice labs are incredibly close to the real exam environment. 10 out of 10.",
    course: "Cloud Engineering Track",
    stars: 5,
  },
];

const bizLogos = ["L'Oréal", "Novartis", "Airbus", "Accenture", "Danone", "P&G", "IBM", "SAP"];

export default function TestimonialSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  const t = testimonials[active];

  return (
    <>
      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="bg-white py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold text-[#1A73E8] uppercase tracking-[0.15em] bg-[#1A73E8]/10 px-4 py-1.5 rounded-full mb-4">
              Community
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121212] tracking-tight">
              Stories from our learners
            </h2>
            <p className="mt-4 text-[#6B7280] text-base sm:text-lg">
              70+ million people are already levelling up on Skillify.
            </p>
          </div>

          {/* Desktop: 4-card grid */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-5 mb-12">
            {testimonials.map((item, i) => (
              <TestimonialCard
                key={i}
                t={item}
                isActive={i === active}
                onClick={() => setActive(i)}
              />
            ))}
          </div>

          {/* Mobile/Tablet: full card + nav */}
          <div className="lg:hidden mb-12">
            <TestimonialCard t={t} isActive={true} onClick={() => {}} />
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-[#E2E8F0] flex items-center justify-center hover:border-[#1A73E8] hover:text-[#1A73E8] text-[#6B7280] transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === active ? "w-6 h-2 bg-[#1A73E8]" : "w-2 h-2 bg-[#E2E8F0]"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-[#E2E8F0] flex items-center justify-center hover:border-[#1A73E8] hover:text-[#1A73E8] text-[#6B7280] transition-all duration-200"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Featured quote */}
          <div className="bg-[#F4F7FB] rounded-3xl p-8 sm:p-10 lg:p-12 border border-[#E2E8F0] relative overflow-hidden">
            <div
              aria-hidden
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#1A73E8]/8 blur-[50px]"
            />
            <Quote size={36} className="text-[#1A73E8]/20 mb-4" />
            <blockquote className="text-xl sm:text-2xl font-semibold text-[#121212] leading-relaxed max-w-3xl mb-6 italic">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#1A73E8]/20">
                <Image src={t.avatar} alt={t.name} width={48} height={48} className="object-cover" />
              </div>
              <div>
                <p className="font-bold text-[#121212] text-sm">{t.name}</p>
                <p className="text-xs text-[#818181]">
                  {t.role} · {t.company}
                </p>
              </div>
              <div className="ml-auto hidden sm:flex items-center gap-1">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=85"
                alt="Take the next step"
                width={800}
                height={500}
                className="object-cover w-full h-64 sm:h-80 lg:h-[440px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D4185]/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm font-semibold opacity-80">Next cohort starting</p>
                <p className="text-xl font-extrabold">July 14, 2025</p>
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="inline-block text-xs font-bold text-[#1A73E8] uppercase tracking-[0.15em] bg-[#1A73E8]/10 px-4 py-1.5 rounded-full mb-5">
                Get Started Today
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#121212] tracking-tight leading-tight mb-5">
                Take the next step toward your personal & professional goals.
              </h2>
              <p className="text-[#6B7280] text-base leading-relaxed mb-8">
                Join now to receive personalized course recommendations from our full catalog of
                3,900+ programs — completely free to start.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <a
                  href="#"
                  className="px-7 py-3.5 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A73E8]/30"
                >
                  Join For Free <ArrowRight size={15} />
                </a>
                <a
                  href="#"
                  className="px-7 py-3.5 rounded-xl border-2 border-[#E2E8F0] text-[#121212] text-sm font-semibold flex items-center justify-center gap-2 hover:border-[#1A73E8] hover:text-[#1A73E8] transition-all duration-200"
                >
                  Browse All Courses
                </a>
              </div>
              {/* Trust chips */}
              <div className="flex flex-wrap gap-2">
                {["No credit card needed", "Cancel anytime", "Free trial available"].map((t) => (
                  <span
                    key={t}
                    className="text-xs font-medium text-[#6B7280] bg-white border border-[#E2E8F0] px-3 py-1.5 rounded-full"
                  >
                    ✓ {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── For Business ─────────────────────────────────── */}
      <section className="bg-white py-20 border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0D4185] uppercase tracking-[0.15em] bg-[#0D4185]/10 px-4 py-1.5 rounded-full mb-5">
                <Building2 size={12} />
                Skillify for Business
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121212] tracking-tight mb-4">
                Equip your entire team with skills that move the needle.
              </h2>
              <p className="text-[#6B7280] text-base leading-relaxed mb-7 max-w-md">
                World-class training programs developed by top universities and companies, all
                managed from a single enterprise dashboard. Measurable ROI from day one.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="px-6 py-3 rounded-xl bg-[#0D4185] hover:opacity-90 text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0D4185]/30"
                >
                  Skillify for Enterprise
                </a>
                <a
                  href="#"
                  className="px-6 py-3 rounded-xl border-2 border-[#0D4185] text-[#0D4185] hover:bg-[#0D4185] hover:text-white text-sm font-semibold transition-all duration-200"
                >
                  Skillify for Teams
                </a>
              </div>
            </div>

            {/* Logo grid */}
            <div>
              <p className="text-xs font-bold text-[#818181] uppercase tracking-widest mb-5">
                Trusted by 2,400+ businesses worldwide
              </p>
              <div className="grid grid-cols-4 gap-4">
                {bizLogos.map((name, i) => (
                  <div
                    key={i}
                    className="bg-[#F4F7FB] border border-[#E2E8F0] rounded-xl h-12 flex items-center justify-center hover:border-[#1A73E8]/30 hover:bg-blue-50 transition-all duration-200"
                  >
                    <span className="text-xs font-bold text-[#818181]">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function TestimonialCard({ t, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 border cursor-pointer transition-all duration-300 ease-in-out ${
        isActive
          ? "border-[#1A73E8] shadow-xl shadow-[#1A73E8]/10 -translate-y-1"
          : "border-[#E2E8F0] shadow-sm hover:shadow-md hover:border-[#1A73E8]/30 hover:-translate-y-0.5"
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#E2E8F0] flex-shrink-0">
          <Image src={t.avatar} alt={t.name} width={44} height={44} className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#121212] leading-tight">{t.name}</p>
          <p className="text-[11px] text-[#818181]">{t.role}</p>
        </div>
      </div>
      <div className="flex gap-0.5 mb-3">
        {[...Array(t.stars)].map((_, i) => (
          <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-4">{t.quote}</p>
      <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
        <span
          className={`text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors duration-200 ${
            isActive
              ? "bg-[#1A73E8]/10 text-[#1A73E8]"
              : "bg-[#F4F7FB] text-[#818181]"
          }`}
        >
          {t.course}
        </span>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getCourse } from "@/lib/services/courseService";
import { getCurriculumPreview } from "@/lib/services/curriculumService";
import { enrollCourse } from "@/lib/services/enrollmentService";
import {
  Star, Clock, Users, BookOpen, Globe, Award,
  PlayCircle, FileText, ChevronDown, ChevronUp,
  Share2, Bookmark, CheckCircle2, Zap,
  ChevronLeft, ChevronRight, BadgeCheck,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";

const badgeColors = {
  Bestseller: "bg-amber-500",
  Hot: "bg-red-500",
  New: "bg-emerald-500",
  Trending: "bg-[#1A73E8]",
};

function StarRow({ rating, size = "w-4 h-4" }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${size} ${i <= Math.round(rating)
              ? "text-amber-400 fill-amber-400"
              : "text-slate-300 fill-slate-200"
            }`}
        />
      ))}
    </span>
  );
}

function buildCourseDetailFromBackend(course, curriculumPreview) {
  const instructorName =
    typeof course.instructor === "string"
      ? course.instructor
      : course.instructor?.name || "Unknown Instructor";

  const instructorObj = {
    name: instructorName,
    designation: course.instructor?.designation || "Expert Instructor",
    bio:
      course.instructor?.bio ||
      `${instructorName} is an experienced instructor with a history of teaching engaging courses.`,
    rating: course.instructor?.rating ?? course.rating ?? 4.5,
    totalStudents: course.instructor?.totalStudents ?? course.students ?? 0,
    totalCourses: course.instructor?.totalCourses ?? 5,
    avatar:
      course.instructor?.avatar_url ||
      course.instructor?.avatar ||
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&face",
  };

  // Real modules/lessons from backend → shape expected by <CurriculumModule>
  const curriculum = (curriculumPreview?.modules || []).map((m) => {
    const totalMin = m.lessons.reduce((a, l) => a + (l.duration_minutes || 0), 0);
    return {
      id: m.id,
      title: m.title,
      lessons: m.lessons.length,
      duration: totalMin ? `${totalMin} min` : "—",
      items: m.lessons.map((l) => ({
        type: l.lesson_type,
        title: l.title,
        duration: l.duration_minutes ? `${l.duration_minutes} min` : "—",
      })),
    };
  });

  const durationMin = course.duration_minutes ?? course.duration ?? 0;

  return {
    id: course.id,
    title: course.title || "Untitled Course",
    image: course.thumbnail_url || course.image || course.cover || "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
    badge: course.badge || "Trending",
    rating: course.avg_rating ?? course.rating ?? 0,
    ratingCount: Math.round((course.total_enrollments ?? course.students ?? 0) * 0.42),
    students: course.total_enrollments ?? course.students ?? 0,
    duration: durationMin ? `${(durationMin / 60).toFixed(1)} Hours` : "0 Hours",
    price: parseFloat(course.price) || 0,
    instructor: instructorObj,
    subtitle: course.description || course.title || "Learn something new today.",
    category: course.categories?.[0]?.name || "General",
    level: course.level || course.difficulty || "Beginner",
    lastUpdated: course.updated_at ? new Date(course.updated_at).toLocaleDateString() : "Today",
    language: course.language || "English",
    originalPrice: Number.isFinite(course.price) ? Math.round(course.price * 2.2) : 0,
    highlights: course.highlights || ["Certificate of Completion", "Lifetime Access", "Downloadable Resources"],
    curriculum,
    quizCount: curriculumPreview?.quiz_count || 0,
    assignmentCount: curriculumPreview?.assignment_count || 0,
    reviews: course.reviews || [],
    relatedCourses: [],
  };
}

/* ─── accordion module ─────────────────────────────────── */
function CurriculumModule({ module, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between px-5 py-4 bg-slate-50 hover:bg-slate-100 transition-colors text-left group"
      >
        <div>
          <p className="font-semibold text-[#121212] text-sm group-hover:text-[#1A73E8] transition-colors">
            {module.title}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {module.lessons} Lessons &bull; {module.duration}
          </p>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
        )}
      </button>
      {open && (
        <ul className="divide-y divide-slate-100">
          {module.items.map((item, i) => (
            <li
              key={i}
              className="flex items-center justify-between px-5 py-3 hover:bg-blue-50/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {item.type === "video" ? (
                  <PlayCircle className="w-4 h-4 text-[#1A73E8] shrink-0" />
                ) : (
                  <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className="text-sm text-[#121212]">{item.title}</span>
              </div>
              <span className="text-xs text-slate-400 shrink-0">{item.duration}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── review card ──────────────────────────────────────── */
function ReviewCard({ review }) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <img
          src={review.avatar}
          alt={review.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="font-semibold text-sm text-[#121212]">{review.name}</p>
          <p className="text-xs text-slate-400">{review.date}</p>
        </div>
        <StarRow rating={review.rating} size="w-3.5 h-3.5" />
      </div>
      <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
    </div>
  );
}

/* ─── related course card ──────────────────────────────── */
function RelatedCard({ course }) {
  return (
    <div className="group bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 shrink-0 w-52">
      <div className="relative h-28 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {course.badge && (
          <span className={`absolute top-2 left-2 ${badgeColors[course.badge]} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}>
            {course.badge}
          </span>
        )}
      </div>
      <div className="p-3">
        <p className="text-xs font-semibold text-[#121212] leading-snug line-clamp-2 group-hover:text-[#1A73E8] transition-colors">
          {course.title}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            {course.rating}
          </span>
          <span className="text-sm font-bold text-[#121212]">${course.price}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── main page ─────────────────────────────────────────── */
export default function CourseDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();
  const [backendCourse, setBackendCourse] = useState(null);
  const [curriculumPreview, setCurriculumPreview] = useState(null);
  const [loadingBackendCourse, setLoadingBackendCourse] = useState(true);
  const [backendCourseError, setBackendCourseError] = useState("");
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("curriculum");
  const [enrolling, setEnrolling] = useState(false);
  const [enrollError, setEnrollError] = useState("");
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadingBackendCourse(true);
    setBackendCourseError("");

    getCourse(token, id)
      .then((course) => {
        if (cancelled) return;
        setBackendCourse(course);
      })
      .catch((error) => {
        if (cancelled) return;
        setBackendCourseError(error.message || "Unable to load course details.");
      })
      .finally(() => {
        if (cancelled) return;
        setLoadingBackendCourse(false);
      });

    getCurriculumPreview(id)
      .then((data) => { if (!cancelled) setCurriculumPreview(data); })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [id, token]);

  const c = backendCourse ? buildCourseDetailFromBackend(backendCourse, curriculumPreview) : null;

  const handleEnroll = async () => {
    if (!token) {
      router.push("/login");
      return;
    }

    setEnrollError("");
    setEnrolling(true);

    try {
      await enrollCourse(token, { course_id: id, amount_paid: 0 });
      setEnrolled(true);
    } catch (err) {
      setEnrollError(err.message || "Enrollment failed. Please try again.");
    } finally {
      setEnrolling(false);
    }
  };

  const scrollRelated = (dir) => {
    const el = document.getElementById("related-scroll");
    if (el) el.scrollBy({ left: dir === "left" ? -220 : 220, behavior: "smooth" });
  };

  if (!c) {
    if (loadingBackendCourse) {
      return (
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl font-semibold text-[#121212]">Loading course details...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-[#121212]">Course not found</p>
          <p className="text-slate-500 mt-2 text-sm">{backendCourseError || "The course you're looking for doesn't exist."}</p>
        </div>
      </div>
    );
  }

  const totalLessons = c.curriculum.reduce((a, m) => a + m.lessons, 0);
  const discount = Math.round(((c.originalPrice - c.price) / c.originalPrice) * 100);
  const tabs = ["curriculum", "instructor", "reviews"];

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#F4F7FB]">
        <div className="bg-gradient-to-r from-[#0d1b2e] via-[#1a2e4a] to-[#0d1b2e] px-4 sm:px-8 lg:px-12 py-10 lg:py-14">
          <div className="max-w-5xl">

            <span className="inline-block bg-[#1A73E8]/20 text-[#60A5FA] text-xs font-semibold px-3 py-1 rounded-full border border-[#1A73E8]/30">
              {c.category}
            </span>

            <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight max-w-2xl">
              {c.title}
            </h1>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
              {c.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-1.5">
                <StarRow rating={c.rating} size="w-4 h-4" />
                <span className="font-bold text-amber-400">{c.rating}</span>
                <span className="text-slate-400">({c.ratingCount.toLocaleString()} ratings)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-slate-400" />
                {c.students.toLocaleString()} students
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-400" />
                {c.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-slate-400" />
                {c.language}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <img
                src={c.instructor.avatar}
                alt={c.instructor.name}
                className="w-9 h-9 rounded-full object-cover border-2 border-[#1A73E8]"
              />
              <div>
                <p className="text-xs text-slate-400">Created by</p>
                <p className="text-sm font-semibold text-white">{c.instructor.name}</p>
              </div>
              <BadgeCheck className="w-5 h-5 text-[#1A73E8] ml-1" />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleEnroll}
              disabled={enrolling || enrolled}
              className="bg-[#1A73E8] hover:bg-[#1558c7] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {enrolled ? "Enrolled" : enrolling ? "Enrolling..." : "Enroll Now"}
            </button>
            <div className="flex flex-col gap-2">
              {enrollError && (
                <p className="text-sm text-red-600">{enrollError}</p>
              )}
              {enrolled && (
                <p className="text-sm text-emerald-700">You are enrolled. Visit My Courses to start learning.</p>
              )}
            </div>

            <button
              onClick={() => setSaved((p) => !p)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${saved
                  ? "bg-[#1A73E8]/15 border-[#1A73E8]/30 text-[#60A5FA]"
                  : "border-slate-600 text-slate-300 hover:border-[#1A73E8] hover:text-white"
                }`}
            >
              <Bookmark
                className={`w-4 h-4 ${saved ? "fill-[#60A5FA]" : ""}`}
              />
              {saved ? "Saved" : "Save"}
            </button>

            <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-600 text-slate-300 hover:border-[#1A73E8] hover:text-white text-sm font-medium transition-all duration-200">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
        <div className="px-2 sm:px-2 lg:px-2 py-8 lg:py-4 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 min-w-0 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: BookOpen, label: "Total Lessons", value: `${totalLessons}` },
                  { icon: Clock, label: "Total Hours", value: c.duration },
                  { icon: Users, label: "Students", value: `${(c.students / 1000).toFixed(1)}k` },
                  { icon: Award, label: "Level", value: c.level },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex flex-col items-center text-center">
                    <Icon className="w-5 h-5 text-[#1A73E8] mb-1.5" />
                    <p className="text-base font-bold text-[#121212]">{value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-3.5 text-sm font-semibold capitalize transition-colors ${activeTab === tab
                          ? "text-[#1A73E8] border-b-2 border-[#1A73E8] bg-blue-50/50"
                          : "text-slate-500 hover:text-[#121212]"
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="p-5 sm:p-6">
                  {activeTab === "curriculum" && (
                    <div className="space-y-3">
                      <h2 className="font-bold text-[#121212] text-lg mb-2">
                        Course Curriculum
                        <span className="ml-2 text-base font-normal text-slate-400">
                          ({totalLessons} lessons)
                        </span>
                      </h2>
                      {c.curriculum.length === 0 ? (
                        <p className="text-sm text-slate-500">No curriculum has been published for this course yet.</p>
                      ) : (
                        c.curriculum.map((module, i) => (
                          <CurriculumModule key={module.id} module={module} defaultOpen={i === 2} />
                        ))
                      )}
                    </div>
                  )}

                  {/* INSTRUCTOR */}
                  {activeTab === "instructor" && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-5">
                        <img
                          src={c.instructor.avatar}
                          alt={c.instructor.name}
                          className="w-24 h-24 rounded-2xl object-cover border-2 border-[#1A73E8]/20 shrink-0"
                        />
                        <div>
                          <h2 className="text-xl font-extrabold text-[#121212]">{c.instructor.name}</h2>
                          <p className="text-sm text-slate-500 mt-0.5">{c.instructor.designation}</p>
                          <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600">
                            <span className="flex items-center gap-1.5">
                              <StarRow rating={c.instructor.rating} size="w-3.5 h-3.5" />
                              <span className="font-semibold text-amber-500">{c.instructor.rating}</span>
                              Instructor Rating
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Users className="w-4 h-4 text-[#1A73E8]" />
                              {(c.instructor.totalStudents / 1000).toFixed(0)}k Students
                            </span>
                            <span className="flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-[#1A73E8]" />
                              {c.instructor.totalCourses} Courses
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed border-l-4 border-[#1A73E8] pl-4">
                        {c.instructor.bio}
                      </p>
                    </div>
                  )}

                  {/* REVIEWS */}
                  {activeTab === "reviews" && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row items-center gap-6 bg-slate-50 rounded-xl p-5 border border-slate-100">
                        <div className="text-center">
                          <p className="text-5xl font-extrabold text-[#121212]">{c.rating}</p>
                          <StarRow rating={c.rating} size="w-5 h-5" />
                          <p className="text-xs text-slate-500 mt-1">Overall Rating</p>
                        </div>
                        <div className="flex-1 space-y-2 w-full">
                          {[5, 4, 3, 2, 1].map((star) => {
                            const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                            return (
                              <div key={star} className="flex items-center gap-2 text-xs">
                                <span className="w-3 text-slate-500 text-right">{star}</span>
                                <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                                <div className="flex-1 bg-slate-200 rounded-full h-1.5">
                                  <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                                </div>
                                <span className="w-6 text-slate-400">{pct}%</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div className="space-y-4">
                        {c.reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {c.relatedCourses.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-[#121212] text-lg flex items-center gap-2">
                      <Zap className="w-5 h-5 text-[#1A73E8]" />
                      Related Courses
                    </h2>
                    <div className="flex gap-2">
                      <button onClick={() => scrollRelated("left")} className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-[#1A73E8] hover:text-white hover:border-[#1A73E8] transition-all duration-200">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button onClick={() => scrollRelated("right")} className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-[#1A73E8] hover:text-white hover:border-[#1A73E8] transition-all duration-200">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div id="related-scroll" className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden">
                    {c.relatedCourses.map((rc) => (
                      <div key={rc.id} className="snap-start">
                        <RelatedCard course={rc} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
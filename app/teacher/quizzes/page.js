"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorQuizzes } from "@/lib/services/quizService";
import { ClipboardList, PlusCircle, Search, Edit2, Users, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function TeacherQuizzesPage() {
  const { token } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!token) return;
    getInstructorQuizzes(token)
      .then(setQuizzes)
      .catch((e) => setError(e.message || "Unable to load quizzes."))
      .finally(() => setLoading(false));
  }, [token]);

  const filtered = quizzes.filter((q) => q.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout>
      <div className="w-full space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#121212] tracking-tight">Quizzes</h1>
            <p className="text-sm text-[#6B7280] mt-1">Create and manage quizzes for your courses.</p>
          </div>
          <Link
            href="/teacher/quizzes/create"
            className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A73E8]/30"
          >
            <PlusCircle size={15} />
            Create Quiz
          </Link>
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search quizzes..."
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/25 focus:border-[#1A73E8] transition-all"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
          {loading ? (
            <p className="text-sm text-[#6B7280] py-16 text-center">Loading quizzes…</p>
          ) : error ? (
            <p className="text-sm text-red-600 py-16 text-center">{error}</p>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ClipboardList className="w-10 h-10 text-[#D1D5DB] mb-3" />
              <p className="font-bold text-[#121212]">No quizzes found</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F4F7FB]">
                  {["Quiz Title", "Course", "Questions", "Submissions", "Avg Score", "Status", ""].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F7FB]">
                {filtered.map((quiz) => (
                  <tr key={quiz.id} className="hover:bg-[#F4F7FB]/60 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                          <ClipboardList size={16} className="text-violet-600" />
                        </div>
                        <span className="font-semibold text-[#121212]">{quiz.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#6B7280] text-xs">{quiz.course_title}</td>
                    <td className="px-5 py-4 text-[#6B7280]">{quiz.question_count}</td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 text-[#6B7280]"><Users size={13} />{quiz.submissions_count}</span>
                    </td>
                    <td className="px-5 py-4">
                      {quiz.avg_score != null ? (
                        <span className={`font-bold ${quiz.avg_score >= 80 ? "text-emerald-600" : quiz.avg_score >= 60 ? "text-amber-500" : "text-red-500"}`}>
                          {quiz.avg_score}%
                        </span>
                      ) : <span className="text-[#9CA3AF] text-xs">No data</span>}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${quiz.status === "active" ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>
                        {quiz.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 flex items-center gap-2">
                      <Link href={`/teacher/quizzes/${quiz.id}/submissions`} className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors text-xs font-semibold">
                        View attempts
                      </Link>
                      <Link href={`/teacher/quizzes/create?edit=${quiz.id}`} className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#1A73E8] hover:bg-[#F4F7FB] transition-colors inline-flex">
                        <Edit2 size={15} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

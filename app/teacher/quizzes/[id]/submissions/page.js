"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorQuiz, getInstructorQuizAttempts } from "@/lib/services/quizService";
import { ArrowLeft, ClipboardList, Users, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";

export default function QuizSubmissionsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();
  const [quiz, setQuiz] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !id) return;
    setLoading(true);
    Promise.all([getInstructorQuiz(token, id), getInstructorQuizAttempts(token, id)])
      .then(([quizData, quizAttempts]) => {
        setQuiz(quizData);
        setAttempts(quizAttempts || []);
      })
      .catch((err) => setError(err.message || "Unable to load quiz submissions."))
      .finally(() => setLoading(false));
  }, [token, id]);

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 text-sm text-[#1A73E8] hover:text-[#1558B0]"
            >
              <ArrowLeft size={16} /> Back
            </button>
            <h1 className="mt-4 text-2xl font-extrabold text-[#121212] tracking-tight">Quiz Submissions</h1>
            <p className="text-sm text-[#6B7280] mt-1">Review student attempts and scores for this quiz.</p>
          </div>
          <Link
            href="/teacher/quizzes"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F4F7FB] text-sm text-[#374151] hover:bg-[#E5E7EB] transition-colors"
          >
            <ClipboardList size={16} /> All quizzes
          </Link>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-sm">
          {loading ? (
            <p className="text-sm text-[#6B7280]">Loading submissions…</p>
          ) : error ? (
            <p className="text-sm text-red-600">{error}</p>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">Quiz</p>
                  <h2 className="text-xl font-bold text-[#111827] mt-1">{quiz?.title || "Untitled quiz"}</h2>
                  <p className="text-sm text-slate-500 mt-1">Passing score {quiz?.passing_score ?? "—"}%</p>
                </div>
                <div className="rounded-2xl bg-slate-50 px-4 py-3 border border-slate-200">
                  <p className="text-xs text-slate-500">Total attempts</p>
                  <p className="text-2xl font-bold text-[#111827]">{attempts.length}</p>
                </div>
              </div>

              {attempts.length === 0 ? (
                <div className="py-16 text-center text-sm text-slate-500">No student attempts have been submitted yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs uppercase tracking-wider text-slate-500">
                        {[
                          "Student",
                          "Score",
                          "Total Points",
                          "Passed",
                          "Submitted",
                          "Actions",
                        ].map((heading) => (
                          <th key={heading} className="px-4 py-3">{heading}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {attempts.map((attempt) => (
                        <tr key={attempt.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-4 font-medium text-[#111827]">{attempt.student_name}</td>
                          <td className="px-4 py-4">{attempt.score ?? "—"}</td>
                          <td className="px-4 py-4">{attempt.total_points ?? "—"}</td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${attempt.passed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                              <CheckCircle2 size={12} /> {attempt.passed ? "Yes" : "No"}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-slate-500">
                            <div className="flex items-center gap-2">
                              <Clock size={12} />
                              <span>{attempt.submitted_at ? new Date(attempt.submitted_at).toLocaleString() : "—"}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <button
                              type="button"
                              className="rounded-xl bg-[#1A73E8] px-3 py-2 text-white text-xs font-semibold hover:bg-[#1558B0] transition-colors"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

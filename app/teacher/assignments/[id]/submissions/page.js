"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorAssignment, getInstructorAssignmentSubmissions } from "@/lib/services/assignmentService";
import { ArrowLeft, FileEdit, Users, Calendar, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { toApiUrl } from "@/lib/services/apiClient";

export default function AssignmentSubmissionsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();
  const [assignment, setAssignment] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !id) return;
    setLoading(true);
    Promise.all([getInstructorAssignment(token, id), getInstructorAssignmentSubmissions(token, id)])
      .then(([assignmentData, assignmentSubs]) => {
        setAssignment(assignmentData);
        setSubmissions(assignmentSubs || []);
      })
      .catch((err) => setError(err.message || "Unable to load assignment submissions."))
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
            <h1 className="mt-4 text-2xl font-extrabold text-[#121212] tracking-tight">Assignment Submissions</h1>
            <p className="text-sm text-[#6B7280] mt-1">Review student work, grades, and feedback for this assignment.</p>
          </div>
          <Link
            href="/teacher/assignments"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F4F7FB] text-sm text-[#374151] hover:bg-[#E5E7EB] transition-colors"
          >
            <FileEdit size={16} /> All assignments
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
          {loading ? (
            <p className="text-sm text-[#6B7280]">Loading submissions…</p>
          ) : error ? (
            <p className="text-sm text-red-600">{error}</p>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">Assignment</p>
                  <h2 className="text-xl font-bold text-[#111827] mt-1">{assignment?.title || "Untitled assignment"}</h2>
                  <p className="text-sm text-slate-500 mt-1">{assignment?.course_title || ""}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 px-4 py-3 border border-slate-200">
                  <p className="text-xs text-slate-500">Total submissions</p>
                  <p className="text-2xl font-bold text-[#111827]">{submissions.length}</p>
                </div>
              </div>

              {submissions.length === 0 ? (
                <div className="py-16 text-center text-sm text-slate-500">No student submissions have been uploaded yet.</div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((submission) => (
                    <div key={submission.id} className="rounded-3xl border border-slate-200 bg-[#FAFBFC] p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-[#111827]">{submission.student_name}</p>
                          <p className="text-xs text-slate-500 mt-1">Submitted {submission.submitted_at ? new Date(submission.submitted_at).toLocaleString() : "—"}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                            <Users size={12} /> Student
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 size={12} /> {submission.grade != null ? `${submission.grade} pts` : "Ungraded"}
                          </span>
                        </div>
                      </div>
                      {submission.file_path && (
                        <a
                          href={toApiUrl(submission.file_path)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex mt-4 items-center gap-2 text-sm font-semibold text-[#1A73E8] hover:underline"
                        >
                          Download submission
                        </a>
                      )}
                      {submission.notes && (
                        <div className="mt-4 rounded-2xl bg-white border border-slate-200 p-4">
                          <p className="text-xs uppercase tracking-[0.16em] text-slate-400 font-semibold">Student notes</p>
                          <p className="mt-2 text-sm text-slate-700">{submission.notes}</p>
                        </div>
                      )}
                      {submission.feedback && (
                        <div className="mt-4 rounded-2xl bg-white border border-slate-200 p-4">
                          <p className="text-xs uppercase tracking-[0.16em] text-slate-400 font-semibold">Instructor feedback</p>
                          <p className="mt-2 text-sm text-slate-700">{submission.feedback}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorAssignments } from "@/lib/services/assignmentService";
import { FileEdit, PlusCircle, Search, Edit2, Users, Calendar } from "lucide-react";
import Link from "next/link";

export default function TeacherAssignmentsPage() {
  const { token } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!token) return;
    getInstructorAssignments(token)
      .then(setAssignments)
      .catch((e) => setError(e.message || "Unable to load assignments."))
      .finally(() => setLoading(false));
  }, [token]);

  const filtered = assignments.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout>
      <div className="w-full space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#121212] tracking-tight">Assignments</h1>
            <p className="text-sm text-[#6B7280] mt-1">Manage tasks and track student submissions.</p>
          </div>
          <Link
            href="/teacher/assignments/create"
            className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1A73E8]/30"
          >
            <PlusCircle size={15} />
            Create Assignment
          </Link>
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments..."
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/25 focus:border-[#1A73E8] transition-all"
          />
        </div>

        <div className="space-y-4">
          {loading ? (
            <p className="text-sm text-[#6B7280] py-16 text-center bg-white rounded-2xl border border-[#E2E8F0]">Loading assignments…</p>
          ) : error ? (
            <p className="text-sm text-red-600 py-16 text-center bg-white rounded-2xl border border-[#E2E8F0]">{error}</p>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-[#E2E8F0]">
              <FileEdit className="w-10 h-10 text-[#D1D5DB] mb-3" />
              <p className="font-bold text-[#121212]">No assignments found</p>
            </div>
          ) : (
            filtered.map((a) => {
              const pct = a.total_students ? Math.round((a.submissions_count / a.total_students) * 100) : 0;
              return (
                <div key={a.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <FileEdit size={18} className="text-emerald-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-[#121212] text-sm">{a.title}</h3>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${a.status === "active" ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>
                            {a.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#818181] mt-0.5">{a.course_title}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-[#6B7280]">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {a.due_days != null ? `Due ${a.due_days} day${a.due_days === 1 ? "" : "s"} after enrollment` : "No due date"}
                          </span>
                          <span className="flex items-center gap-1"><Users size={12} />{a.submissions_count}/{a.total_students} submitted</span>
                        </div>
                        {a.total_students > 0 && (
                          <div className="mt-3 flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-[#F4F7FB] rounded-full overflow-hidden max-w-[200px]">
                              <div className="h-full bg-[#1A73E8] rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-[11px] font-bold text-[#121212]">{pct}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/teacher/assignments/${a.id}/submissions`}
                        className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors text-xs font-semibold"
                      >
                        View submissions
                      </Link>
                      <Link
                        href={`/teacher/assignments/create?edit=${a.id}`}
                        className="p-2 rounded-xl text-[#9CA3AF] hover:text-[#1A73E8] hover:bg-[#F4F7FB] transition-colors flex-shrink-0"
                      >
                        <Edit2 size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

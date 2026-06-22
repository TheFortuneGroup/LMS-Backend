"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorCourses } from "@/lib/services/courseService";
import { uploadFile } from "@/lib/services/curriculumService";
import {
  getInstructorAssignment, addAssignment, updateAssignment,
} from "@/lib/services/assignmentService";
import { ChevronDown, Loader2, FileEdit, Upload } from "lucide-react";

function FieldLabel({ children, required }) {
  return (
    <label className="block text-sm font-semibold text-[#121212] mb-1.5">
      {children}{required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );
}

const dueDaysToDateInput = (days) => {
  if (days == null) return "";
  const d = new Date();
  d.setDate(d.getDate() + Number(days));
  return d.toISOString().slice(0, 16);
};

const dateInputToDueDays = (value) => {
  if (!value) return null;
  const diffMs = new Date(value).getTime() - Date.now();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
};

function CreateAssignmentForm() {
  const router = useRouter();
  const { token } = useAuth();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    courseId: "",
    description: "",
    dueDate: "",
    maxScore: "100",
    allowLateSubmission: false,
    submissionType: "text",
  });
  const [file, setFile] = useState(null);
  const [existingFilePath, setExistingFilePath] = useState(null);
  const [loading, setLoading] = useState(!!editId);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!token) return;
    getInstructorCourses(token).then(setCourses).catch(() => {});
  }, [token]);

  useEffect(() => {
    if (!token || !editId) return;
    getInstructorAssignment(token, editId)
      .then((a) => {
        setForm({
          title: a.title,
          courseId: a.course_id,
          description: a.description || "",
          dueDate: dueDaysToDateInput(a.due_days),
          maxScore: String(a.max_score ?? 100),
          allowLateSubmission: false,
          submissionType: "text",
        });
        setExistingFilePath(a.file_path || null);
      })
      .catch((e) => alert(e.message || "Unable to load assignment."))
      .finally(() => setLoading(false));
  }, [token, editId]);

  const update = (key) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = "Title is required";
    if (!form.courseId) next.courseId = "Select a course";
    if (!form.description.trim()) next.description = "Description is required";
    if (!form.dueDate) next.dueDate = "Due date is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      let file_path = existingFilePath;
      if (file) {
        const res = await uploadFile(token, form.courseId, "assignments", file);
        file_path = res.path;
      }
      const payload = {
        title: form.title,
        description: form.description,
        file_path,
        max_score: parseInt(form.maxScore) || 100,
        due_days: dateInputToDueDays(form.dueDate),
      };
      if (editId) {
        await updateAssignment(token, form.courseId, editId, payload);
      } else {
        await addAssignment(token, form.courseId, payload);
      }
      router.push("/teacher/assignments");
    } catch (err) {
      alert(err.message || "Failed to save assignment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-sm text-[#6B7280] py-16 text-center">Loading assignment…</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="">
        <div className="mb-8 rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-emerald-50 to-teal-50 p-5 sm:p-6 lg:p-8">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
            Assignment Builder
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">{editId ? "Edit Assignment" : "Create an Assignment"}</h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">Set tasks, deadlines, and submission requirements for students.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6 lg:p-8 space-y-6">
            {/* First Row: Title | Max Score */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <FieldLabel required>Assignment Title</FieldLabel>
                <input
                  type="text"
                  value={form.title}
                  onChange={update("title")}
                  placeholder="e.g. Build a REST API with Express"
                  className={`w-full px-4 py-3 sm:py-2.5 rounded-xl border text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all ${errors.title ? "border-red-400" : "border-slate-200"}`}
                />
                {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
              </div>
              <div>
                <FieldLabel>Max Score</FieldLabel>
                <input
                  type="number"
                  min="1"
                  value={form.maxScore}
                  onChange={update("maxScore")}
                  className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all"
                />
              </div>
            </div>

            {/* Second Row: Course | Submission Type */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <FieldLabel required>Course</FieldLabel>
                <div className="relative">
                  <select
                    value={form.courseId}
                    onChange={update("courseId")}
                    className={`w-full px-4 py-3 sm:py-2.5 rounded-xl border text-sm sm:text-base text-[#121212] bg-white focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all appearance-none cursor-pointer ${errors.courseId ? "border-red-400" : "border-slate-200"}`}
                  >
                    <option value="">Select a course…</option>
                    {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                  <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
                {errors.courseId && <p className="text-xs text-red-500 mt-1">{errors.courseId}</p>}
              </div>
              <div>
                <FieldLabel>Submission Type</FieldLabel>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "text", label: "Text Response" },
                    { value: "file", label: "File Upload" },
                    { value: "both", label: "Both" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, submissionType: opt.value }))}
                      className={`py-2 px-2 rounded-xl border-2 text-xs font-semibold transition-all whitespace-nowrap ${
                        form.submissionType === opt.value ? "bg-[#1A73E8] border-[#1A73E8] text-white" : "border-[#E2E8F0] text-[#6B7280] hover:border-[#1A73E8]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Third Row: Due Date (Full Width) */}
            <div>
              <FieldLabel required>Due Date</FieldLabel>
              <input
                type="datetime-local"
                value={form.dueDate}
                onChange={update("dueDate")}
                className={`w-full px-4 py-3 sm:py-2.5 rounded-xl border text-sm sm:text-base text-[#121212] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all ${errors.dueDate ? "border-red-400" : "border-slate-200"}`}
              />
              {errors.dueDate && <p className="text-xs text-red-500 mt-1">{errors.dueDate}</p>}
            </div>

            {/* Description */}
            <div>
              <FieldLabel required>Instructions / Description</FieldLabel>
              <textarea
                value={form.description}
                onChange={update("description")}
                rows={5}
                placeholder="Describe the assignment requirements, expected deliverables, and any resources students should use..."
                className={`w-full px-4 py-3 rounded-xl border text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all resize-none ${errors.description ? "border-red-400" : "border-slate-200"}`}
              />
              {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
            </div>

            {/* Attachment */}
            <div>
              <FieldLabel>Attachment (optional)</FieldLabel>
              <label className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-[#1A73E8] cursor-pointer transition-colors">
                <Upload size={16} className="text-slate-400" />
                <span className="text-sm text-slate-500 truncate">
                  {file ? file.name : existingFilePath ? "Replace existing attachment" : "Attach instructions sheet (PDF, DOCX, ZIP)"}
                </span>
                <input type="file" className="hidden" accept=".pdf,.docx,.zip" onChange={(e) => setFile(e.target.files[0])} />
              </label>
            </div>

            {/* Late Submissions & Actions */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-slate-100">
              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setForm((f) => ({ ...f, allowLateSubmission: !f.allowLateSubmission }))}
                  className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${form.allowLateSubmission ? "bg-[#1A73E8]" : "bg-[#D1D5DB]"}`}
                >
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${form.allowLateSubmission ? "left-6" : "left-1"}`} />
                </div>
                <span className="text-sm font-medium text-[#121212]">Allow late submissions</span>
              </label>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => router.push("/teacher/assignments")}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl border border-slate-200 bg-white text-[#121212] font-semibold text-sm hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#1A73E8] hover:bg-[#1558b0] disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all"
                >
                  {submitting && <Loader2 size={16} className="animate-spin" />}
                  {submitting ? "Saving…" : editId ? "Save Changes" : "Publish Assignment"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default function CreateAssignmentPage() {
  return (
    <Suspense fallback={<DashboardLayout><p className="text-sm text-[#6B7280] py-16 text-center">Loading…</p></DashboardLayout>}>
      <CreateAssignmentForm />
    </Suspense>
  );
}

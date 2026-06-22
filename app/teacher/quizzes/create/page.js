"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getInstructorCourses } from "@/lib/services/courseService";
import { getInstructorQuiz, addQuiz, updateQuiz } from "@/lib/services/quizService";
import {
  PlusCircle, Trash2, ChevronDown, Loader2, ClipboardList, Check,
} from "lucide-react";

const QUESTION_TYPES = ["Multiple Choice", "True / False", "Short Answer"];
const TYPE_TO_BACKEND = { "Multiple Choice": "multiple_choice", "True / False": "true_false", "Short Answer": "short_answer" };
const BACKEND_TO_TYPE = { multiple_choice: "Multiple Choice", true_false: "True / False", short_answer: "Short Answer" };

function FieldLabel({ children, required }) {
  return (
    <label className="block text-sm font-semibold text-[#121212] mb-1.5">
      {children}{required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );
}

function QuestionCard({ q, index, onChange, onRemove }) {
  const update = (key, val) => onChange({ ...q, [key]: val });
  const updateOption = (i, val) => {
    const opts = [...q.options];
    opts[i] = val;
    update("options", opts);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-wider">Question {index + 1}</span>
        <button type="button" onClick={onRemove} className="p-2 sm:p-1.5 rounded-lg text-[#9CA3AF] hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0">
          <Trash2 size={16} />
        </button>
      </div>

      <div>
        <FieldLabel required>Question Text</FieldLabel>
        <textarea
          value={q.text}
          onChange={(e) => update("text", e.target.value)}
          placeholder="Enter your question here..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all resize-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <FieldLabel>Question Type</FieldLabel>
          <div className="relative">
            <select
              value={q.type}
              onChange={(e) => update("type", e.target.value)}
              className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] bg-white focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all appearance-none cursor-pointer"
            >
              {QUESTION_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
        <div>
          <FieldLabel>Points</FieldLabel>
          <input
            type="number"
            min="1"
            value={q.points}
            onChange={(e) => update("points", e.target.value)}
            className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all"
          />
        </div>
      </div>

      {q.type === "Multiple Choice" && (
        <div className="space-y-3">
          <FieldLabel>Options (click to mark correct answer)</FieldLabel>
          {q.options.map((opt, i) => (
            <div key={i} className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => update("correctIndex", i)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  q.correctIndex === i ? "bg-[#1A73E8] border-[#1A73E8]" : "border-[#D1D5DB] hover:border-[#1A73E8]"
                }`}
              >
                {q.correctIndex === i && <Check size={12} className="text-white" />}
              </button>
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all"
              />
            </div>
          ))}
        </div>
      )}

      {q.type === "True / False" && (
        <div>
          <FieldLabel>Correct Answer</FieldLabel>
          <div className="grid grid-cols-2 gap-3">
            {["True", "False"].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => update("correctIndex", opt)}
                className={`py-3 sm:py-2 rounded-xl border-2 text-sm sm:text-base font-semibold transition-all ${
                  q.correctIndex === opt ? "bg-[#1A73E8] border-[#1A73E8] text-white" : "border-[#E2E8F0] text-[#6B7280] hover:border-[#1A73E8]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {q.type === "Short Answer" && (
        <div>
          <FieldLabel>Correct Answer (used for auto-grading)</FieldLabel>
          <input
            type="text"
            value={q.shortAnswer}
            onChange={(e) => update("shortAnswer", e.target.value)}
            placeholder="Expected answer text"
            className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all"
          />
        </div>
      )}
    </div>
  );
}

const emptyQuestion = () => ({
  id: Date.now() + Math.random(),
  text: "",
  type: "Multiple Choice",
  points: 1,
  options: ["", "", "", ""],
  correctIndex: 0,
  shortAnswer: "",
});

function CreateQuizForm() {
  const router = useRouter();
  const { token } = useAuth();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: "", courseId: "", timeLimit: "", passingScore: "60" });
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [loading, setLoading] = useState(!!editId);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!token) return;
    getInstructorCourses(token).then(setCourses).catch(() => {});
  }, [token]);

  useEffect(() => {
    if (!token || !editId) return;
    getInstructorQuiz(token, editId)
      .then((quiz) => {
        setForm({
          title: quiz.title,
          courseId: quiz.course_id,
          timeLimit: quiz.time_limit_minutes ?? "",
          passingScore: String(quiz.passing_score ?? 60),
        });
        setQuestions(
          quiz.questions.length
            ? quiz.questions.map((q) => {
                let opts = ["", "", "", ""];
                try { const parsed = JSON.parse(q.options || "[]"); if (parsed.length) opts = parsed; } catch {}
                const type = BACKEND_TO_TYPE[q.question_type] || "Multiple Choice";
                return {
                  id: q.id,
                  text: q.question_text,
                  type,
                  points: q.points,
                  options: type === "Multiple Choice" ? opts : ["", "", "", ""],
                  correctIndex: type === "Multiple Choice" ? opts.indexOf(q.correct_answer) : type === "True / False" ? q.correct_answer : 0,
                  shortAnswer: type === "Short Answer" ? q.correct_answer || "" : "",
                };
              })
            : [emptyQuestion()]
        );
      })
      .catch((e) => alert(e.message || "Unable to load quiz."))
      .finally(() => setLoading(false));
  }, [token, editId]);

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = "Title is required";
    if (!form.courseId) next.courseId = "Select a course";
    if (questions.length === 0) next.questions = "Add at least one question";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildPayload = () => ({
    title: form.title,
    passing_score: parseInt(form.passingScore) || 60,
    time_limit_minutes: form.timeLimit ? parseInt(form.timeLimit) : null,
    questions: questions.map((q, i) => {
      const question_type = TYPE_TO_BACKEND[q.type];
      let options = null;
      let correct_answer = null;
      if (q.type === "Multiple Choice") {
        options = JSON.stringify(q.options.filter((o) => o.trim() !== ""));
        correct_answer = q.options[q.correctIndex] ?? "";
      } else if (q.type === "True / False") {
        options = JSON.stringify(["True", "False"]);
        correct_answer = q.correctIndex === "False" ? "False" : "True";
      } else {
        correct_answer = q.shortAnswer || "";
      }
      return {
        question_text: q.text,
        question_type,
        options,
        correct_answer,
        points: Number(q.points) || 1,
        order: i,
      };
    }),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const payload = buildPayload();
      if (editId) {
        await updateQuiz(token, form.courseId, editId, payload);
      } else {
        await addQuiz(token, form.courseId, payload);
      }
      router.push("/teacher/quizzes");
    } catch (e) {
      alert(e.message || "Failed to save quiz.");
    } finally {
      setSubmitting(false);
    }
  };

  const addQuestion = () => setQuestions((q) => [...q, emptyQuestion()]);
  const removeQuestion = (i) => setQuestions((q) => q.filter((_, idx) => idx !== i));
  const updateQuestion = (i, val) => setQuestions((q) => q.map((item, idx) => (idx === i ? val : item)));

  const totalPoints = questions.reduce((s, q) => s + Number(q.points || 0), 0);

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-sm text-[#6B7280] py-16 text-center">Loading quiz…</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="">
        <div className="mb-8 rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-violet-50 to-indigo-50 p-5 sm:p-6 lg:p-8">
          <span className="inline-flex items-center rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
            Quiz Builder
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">{editId ? "Edit Quiz" : "Create a New Quiz"}</h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">Design assessments to test your students' understanding.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Details */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <FieldLabel required>Quiz Title</FieldLabel>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => { setForm((f) => ({ ...f, title: e.target.value })); setErrors((er) => ({ ...er, title: undefined })); }}
                    placeholder="e.g. JavaScript Fundamentals Assessment"
                    className={`w-full px-4 py-3 sm:py-2.5 rounded-xl border text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all ${errors.title ? "border-red-400" : "border-slate-200"}`}
                  />
                  {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
                </div>

                <div>
                  <FieldLabel required>Course</FieldLabel>
                  <div className="relative">
                    <select
                      value={form.courseId}
                      onChange={(e) => { setForm((f) => ({ ...f, courseId: e.target.value })); setErrors((er) => ({ ...er, courseId: undefined })); }}
                      className={`w-full px-4 py-3 sm:py-2.5 rounded-xl border text-sm sm:text-base text-[#121212] bg-white focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all appearance-none cursor-pointer ${errors.courseId ? "border-red-400" : "border-slate-200"}`}
                    >
                      <option value="">Select course…</option>
                      {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                    </select>
                    <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                  {errors.courseId && <p className="text-xs text-red-500 mt-1">{errors.courseId}</p>}
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div>
                  <FieldLabel>Time Limit (min)</FieldLabel>
                  <input
                    type="number"
                    min="1"
                    value={form.timeLimit}
                    onChange={(e) => setForm((f) => ({ ...f, timeLimit: e.target.value }))}
                    placeholder="30"
                    className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all"
                  />
                </div>

                <div>
                  <FieldLabel>Passing Score (%)</FieldLabel>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={form.passingScore}
                    onChange={(e) => setForm((f) => ({ ...f, passingScore: e.target.value }))}
                    className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-slate-200 text-sm sm:text-base text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-2 sm:px-0">
              <div>
                <h2 className="font-bold text-lg sm:text-xl text-[#121212]">Questions</h2>
                <p className="text-sm text-slate-600 mt-1"><span className="font-semibold">{questions.length}</span> question{questions.length !== 1 ? 's' : ''} · <span className="font-semibold">{totalPoints}</span> pts total</p>
              </div>
            </div>
            {errors.questions && <p className="text-xs text-red-500 px-2 sm:px-0">{errors.questions}</p>}
            <div className="space-y-4">
              {questions.map((q, i) => (
                <QuestionCard key={q.id} q={q} index={i} onChange={(val) => updateQuestion(i, val)} onRemove={() => removeQuestion(i)} />
              ))}
            </div>
            <button
              type="button"
              onClick={addQuestion}
              className="w-full flex items-center justify-center gap-2 py-3 sm:py-4 rounded-2xl border-2 border-dashed border-[#1A73E8]/30 text-[#1A73E8] hover:bg-[#1A73E8]/[0.04] text-sm sm:text-base font-semibold transition-all"
            >
              <PlusCircle size={18} />
              Add Question
            </button>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row items-center gap-3 pb-6 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => router.push("/teacher/quizzes")}
              className="w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-xl border border-slate-200 bg-white text-[#121212] font-semibold text-sm sm:text-base hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#1A73E8] hover:bg-[#1558b0] disabled:opacity-60 text-white font-semibold px-6 py-3 sm:py-2.5 rounded-xl text-sm sm:text-base transition-all"
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}
              {submitting ? "Saving…" : editId ? "Save Changes" : "Publish Quiz"}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default function CreateQuizPage() {
  return (
    <Suspense fallback={<DashboardLayout><p className="text-sm text-[#6B7280] py-16 text-center">Loading…</p></DashboardLayout>}>
      <CreateQuizForm />
    </Suspense>
  );
}

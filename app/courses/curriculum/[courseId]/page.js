"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Plus, Trash2, ChevronDown, ChevronRight, Video, FileText,
  AlignLeft, ClipboardList, FileEdit, Loader2, Check, Eye,
  Upload, GripVertical, BookOpen, Save, Send,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getCourse, updateCourse } from "@/lib/services/courseService";
import {
  getCurriculum,
  addModule, updateModule, deleteModule,
  addLesson, deleteLesson,
  uploadFile,
} from "@/lib/services/curriculumService";
import { addQuiz, deleteQuiz } from "@/lib/services/quizService";
import { addAssignment, deleteAssignment } from "@/lib/services/assignmentService";

const LESSON_ICONS = { video: Video, pdf: FileText, text: AlignLeft };
const LESSON_COLORS = { video: "text-violet-600 bg-violet-100", pdf: "text-red-500 bg-red-100", text: "text-emerald-600 bg-emerald-100" };

// ── Small reusable components ─────────────────────────────────────────────────

function Badge({ children, color = "blue" }) {
  const colors = { blue: "bg-[#1A73E8]/10 text-[#1A73E8]", green: "bg-emerald-100 text-emerald-600", gray: "bg-slate-100 text-slate-500" };
  return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${colors[color]}`}>{children}</span>;
}

function SectionCard({ icon: Icon, iconColor, title, count, children, onAdd, addLabel }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <Icon size={18} className={iconColor} />
          <h3 className="font-bold text-[#121212]">{title}</h3>
          <Badge color="gray">{count}</Badge>
        </div>
        {onAdd && (
          <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A73E8]/10 text-[#1A73E8] text-xs font-semibold hover:bg-[#1A73E8]/20 transition-colors">
            <Plus size={13} />{addLabel}
          </button>
        )}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

// ── Add Lesson Modal ──────────────────────────────────────────────────────────

function LessonModal({ courseId, moduleId, token, onSave, onClose }) {
  const [form, setForm] = useState({ title: "", lesson_type: "video", content: "", duration_minutes: "", is_preview: false });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);

  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const folderFor = { video: "videos", pdf: "documents", text: null };

  const submit = async () => {
    if (!form.title.trim()) return;
    if (folderFor[form.lesson_type] && !file) {
      alert(`Please upload a ${form.lesson_type === "video" ? "video" : "PDF"} file before saving.`);
      return;
    }
    setSaving(true);
    try {
      let content = form.content;
      if (file && folderFor[form.lesson_type]) {
        const { path } = await uploadFile(token, courseId, folderFor[form.lesson_type], file);
        content = path;
      }
      const lesson = await addLesson(token, courseId, moduleId, {
        ...form,
        content,
        duration_minutes: form.duration_minutes ? parseInt(form.duration_minutes) : null,
        order: 0,
      });
      onSave(lesson);
      onClose();
    } catch (e) { alert(e.message); }
    finally { setSaving(false); }
  };

  const inputCls = "w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all";

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-bold text-[#121212] mb-4">Add Lesson</h3>
        <div className="space-y-3">
          <input type="text" value={form.title} onChange={upd("title")} placeholder="Lesson title*" className={inputCls} />
          <div className="flex gap-2">
            {["video", "pdf", "text"].map((t) => {
              const Icon = LESSON_ICONS[t];
              return (
                <button key={t} type="button" onClick={() => setForm((f) => ({ ...f, lesson_type: t }))}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border-2 text-xs font-semibold capitalize transition-all ${form.lesson_type === t ? "border-[#1A73E8] bg-[#1A73E8]/10 text-[#1A73E8]" : "border-slate-200 text-slate-500"}`}>
                  <Icon size={13} />{t}
                </button>
              );
            })}
          </div>
          {form.lesson_type === "text" ? (
            <textarea value={form.content} onChange={upd("content")} rows={4} placeholder="Lesson content…" className={`${inputCls} resize-none`} />
          ) : (
            <div onClick={() => fileRef.current?.click()}
              className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-[#1A73E8] cursor-pointer transition-colors">
              <Upload size={16} className="text-slate-400" />
              <span className="text-sm text-slate-500">{file ? file.name : `Upload ${form.lesson_type === "video" ? "video (MP4/WebM)" : "PDF"}`}</span>
              <input ref={fileRef} type="file" className="hidden"
                accept={form.lesson_type === "video" ? "video/*" : "application/pdf"}
                onChange={(e) => setFile(e.target.files[0])} />
            </div>
          )}
          <div className="flex gap-2">
            <input type="number" value={form.duration_minutes} onChange={upd("duration_minutes")} placeholder="Duration (min)" className={`${inputCls} flex-1`} />
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={form.is_preview} onChange={upd("is_preview")} className="rounded" />
              Free preview
            </label>
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={submit} disabled={saving || !form.title.trim()}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold disabled:opacity-60">
            {saving && <Loader2 size={14} className="animate-spin" />}
            {saving ? "Saving…" : "Add Lesson"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Add Quiz Modal ────────────────────────────────────────────────────────────

function QuizModal({ courseId, token, onSave, onClose }) {
  const [title, setTitle] = useState("");
  const [passingScore, setPassingScore] = useState("60");
  const [timeLimit, setTimeLimit] = useState("");
  const [questions, setQuestions] = useState([{ question_text: "", question_type: "multiple_choice", options: ["", "", "", ""], correctIndex: 0, points: 1, order: 0 }]);
  const [saving, setSaving] = useState(false);

  const addQ = () => setQuestions((q) => [...q, { question_text: "", question_type: "multiple_choice", options: ["", "", "", ""], correctIndex: 0, points: 1, order: q.length }]);
  const updQ = (i, k, v) => setQuestions((qs) => qs.map((q, idx) => idx === i ? { ...q, [k]: v } : q));
  const delQ = (i) => setQuestions((qs) => qs.filter((_, idx) => idx !== i));

  const submit = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const payload = questions.map((q) => ({
        question_text: q.question_text,
        question_type: q.question_type,
        options: JSON.stringify(q.options),
        correct_answer: q.options[q.correctIndex] || "",
        points: q.points,
        order: q.order,
      }));

      const quiz = await addQuiz(token, courseId, {
        title,
        passing_score: parseInt(passingScore),
        time_limit_minutes: timeLimit ? parseInt(timeLimit) : null,
        questions: payload,
      });
      onSave(quiz);
      onClose();
    } catch (e) { alert(e.message); }
    finally { setSaving(false); }
  };

  const inputCls = "w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8]";

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl my-4" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-bold text-[#121212] mb-4">Add Quiz</h3>
        <div className="space-y-3">
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Quiz title*" className={inputCls} />
          <div className="flex gap-2">
            <div className="flex-1"><label className="text-xs font-medium text-slate-500 mb-1 block">Passing Score (%)</label>
              <input type="number" value={passingScore} onChange={(e) => setPassingScore(e.target.value)} className={inputCls} /></div>
            <div className="flex-1"><label className="text-xs font-medium text-slate-500 mb-1 block">Time Limit (min)</label>
              <input type="number" value={timeLimit} onChange={(e) => setTimeLimit(e.target.value)} placeholder="No limit" className={inputCls} /></div>
          </div>
          <div className="border-t border-slate-100 pt-3 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#121212]">Questions ({questions.length})</span>
              <button onClick={addQ} className="flex items-center gap-1 text-xs text-[#1A73E8] font-semibold"><Plus size={13} />Add</button>
            </div>
            {questions.map((q, i) => (
              <div key={i} className="bg-[#F4F7FB] rounded-xl p-3 space-y-3">
                <div className="flex gap-2">
                  <input type="text" value={q.question_text} onChange={(e) => updQ(i, "question_text", e.target.value)}
                    placeholder={`Question ${i + 1}`} className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A73E8]" />
                  <button onClick={() => delQ(i)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, oi) => (
                    <input key={oi} type="text" value={opt} onChange={(e) => {
                      const nextOptions = [...q.options];
                      nextOptions[oi] = e.target.value;
                      updQ(i, "options", nextOptions);
                    }}
                      placeholder={`Option ${oi + 1}`} className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A73E8]" />
                  ))}
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Correct answer</label>
                  <select value={q.correctIndex} onChange={(e) => updQ(i, "correctIndex", Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8]">
                    {q.options.map((opt, oi) => (
                      <option key={oi} value={oi}>{opt ? opt : `Option ${oi + 1}`}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600">Cancel</button>
          <button onClick={submit} disabled={saving || !title.trim()}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold disabled:opacity-60">
            {saving && <Loader2 size={14} className="animate-spin" />}{saving ? "Saving…" : "Add Quiz"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Add Assignment Modal ──────────────────────────────────────────────────────

function AssignmentModal({ courseId, token, onSave, onClose }) {
  const [form, setForm] = useState({ title: "", description: "", max_score: "100", due_days: "" });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);
  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      let file_path = null;
      if (file) {
        const { path } = await uploadFile(token, courseId, "assignments", file);
        file_path = path;
      }
      const assignment = await addAssignment(token, courseId, {
        title: form.title, description: form.description || null,
        file_path, max_score: parseInt(form.max_score) || 100,
        due_days: form.due_days ? parseInt(form.due_days) : null,
      });
      onSave(assignment);
      onClose();
    } catch (e) { alert(e.message); }
    finally { setSaving(false); }
  };

  const inputCls = "w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8]";

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-bold text-[#121212] mb-4">Add Assignment</h3>
        <div className="space-y-3">
          <input type="text" value={form.title} onChange={upd("title")} placeholder="Assignment title*" className={inputCls} />
          <textarea value={form.description} onChange={upd("description")} rows={3} placeholder="Instructions…" className={`${inputCls} resize-none`} />
          <div className="flex gap-2">
            <input type="number" value={form.max_score} onChange={upd("max_score")} placeholder="Max score" className={`${inputCls} flex-1`} />
            <input type="number" value={form.due_days} onChange={upd("due_days")} placeholder="Due (days)" className={`${inputCls} flex-1`} />
          </div>
          <div onClick={() => fileRef.current?.click()}
            className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-[#1A73E8] cursor-pointer transition-colors">
            <Upload size={16} className="text-slate-400" />
            <span className="text-sm text-slate-500">{file ? file.name : "Attach file (PDF, DOCX, ZIP)"}</span>
            <input ref={fileRef} type="file" className="hidden" accept=".pdf,.docx,.zip" onChange={(e) => setFile(e.target.files[0])} />
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600">Cancel</button>
          <button onClick={submit} disabled={saving || !form.title.trim()}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold disabled:opacity-60">
            {saving && <Loader2 size={14} className="animate-spin" />}{saving ? "Saving…" : "Add Assignment"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function CurriculumBuilderPage() {
  const { courseId } = useParams();
  const { token } = useAuth();
  const router = useRouter();

  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [expanded, setExpanded] = useState({});
  const [modal, setModal] = useState(null); // { type, moduleId? }
  const [newModTitle, setNewModTitle] = useState("");
  const [addingMod, setAddingMod] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!token || !courseId) return;
    Promise.all([getCourse(token, courseId), getCurriculum(token, courseId)])
      .then(([c, curr]) => {
        setCourse(c);
        setModules(curr.modules || []);
        setQuizzes(curr.quizzes || []);
        setAssignments(curr.assignments || []);
        const exp = {};
        (curr.modules || []).forEach((m) => { exp[m.id] = true; });
        setExpanded(exp);
      })
      .catch((e) => alert(e.message))
      .finally(() => setLoading(false));
  }, [token, courseId]);

  const handleAddModule = async () => {
    if (!newModTitle.trim()) return;
    setAddingMod(true);
    try {
      const m = await addModule(token, courseId, { title: newModTitle, order: modules.length });
      setModules((ms) => [...ms, { ...m, lessons: [] }]);
      setExpanded((e) => ({ ...e, [m.id]: true }));
      setNewModTitle("");
    } catch (e) { alert(e.message); }
    finally { setAddingMod(false); }
  };

  const handleDeleteModule = async (moduleId) => {
    if (!confirm("Delete this module and all its lessons?")) return;
    await deleteModule(token, courseId, moduleId);
    setModules((ms) => ms.filter((m) => m.id !== moduleId));
  };

  const handleLessonAdded = (moduleId, lesson) => {
    setModules((ms) => ms.map((m) => m.id === moduleId ? { ...m, lessons: [...(m.lessons || []), lesson] } : m));
  };

  const handleDeleteLesson = async (moduleId, lessonId) => {
    await deleteLesson(token, courseId, lessonId);
    setModules((ms) => ms.map((m) => m.id === moduleId ? { ...m, lessons: m.lessons.filter((l) => l.id !== lessonId) } : m));
  };

  const handlePublish = async () => {
    setPublishing(true);
    try {
      await updateCourse(token, courseId, { status: "published" });
      router.push("/teacher/courses");
    } catch (e) { alert(e.message); }
    finally { setPublishing(false); }
  };

  const handleSaveDraft = () => router.push("/teacher/courses");

  const totalLessons = modules.reduce((s, m) => s + (m.lessons?.length || 0), 0);

  if (loading) return (
    <DashboardLayout>
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="animate-spin text-[#1A73E8]" />
      </div>
    </DashboardLayout>
  );

  return (
    <DashboardLayout>
      <div className="w-full space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center rounded-full bg-[#1A73E8]/10 px-3 py-1 text-xs font-medium text-[#1A73E8]">Step 2 of 2</span>
              <Badge color="gray">{course?.status}</Badge>
            </div>
            <h1 className="text-xl font-extrabold text-[#121212] tracking-tight truncate max-w-md">{course?.title}</h1>
            <p className="text-sm text-slate-500 mt-0.5">{modules.length} modules · {totalLessons} lessons · {quizzes.length} quizzes · {assignments.length} assignments</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button onClick={() => setShowPreview((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-semibold transition-all ${showPreview ? "border-[#1A73E8] bg-[#1A73E8]/10 text-[#1A73E8]" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              <Eye size={15} />{showPreview ? "Hide" : "Preview"}
            </button>
            <button onClick={handleSaveDraft} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              <Save size={15} />Draft
            </button>
            <button onClick={handlePublish} disabled={publishing}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1558b0] text-white text-sm font-semibold disabled:opacity-60 transition-all">
              {publishing ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              {publishing ? "Publishing…" : "Publish"}
            </button>
          </div>
        </div>

        <div className={`grid gap-5 ${showPreview ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
          {/* Builder */}
          <div className="space-y-4">
            {/* Add Module */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
              <p className="text-sm font-bold text-[#121212] mb-3 flex items-center gap-2"><BookOpen size={16} className="text-[#1A73E8]" />Add Module</p>
              <div className="flex gap-2">
                <input type="text" value={newModTitle} onChange={(e) => setNewModTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddModule()}
                  placeholder="Module title, e.g. Introduction to React"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all" />
                <button onClick={handleAddModule} disabled={addingMod || !newModTitle.trim()}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold disabled:opacity-50 transition-all">
                  {addingMod ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                  Add
                </button>
              </div>
            </div>

            {/* Modules list */}
            {modules.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 bg-white rounded-2xl border border-dashed border-[#E2E8F0] text-slate-400">
                <BookOpen size={28} className="mb-2" />
                <p className="text-sm font-medium">No modules yet. Add your first module above.</p>
              </div>
            ) : (
              modules.map((mod) => (
                <div key={mod.id} className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3 bg-[#F4F7FB] border-b border-[#E2E8F0]">
                    <GripVertical size={16} className="text-slate-300 cursor-grab" />
                    <button onClick={() => setExpanded((e) => ({ ...e, [mod.id]: !e[mod.id] }))} className="flex-1 flex items-center gap-2 text-left">
                      {expanded[mod.id] ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
                      <span className="font-bold text-sm text-[#121212]">{mod.title}</span>
                      <Badge color="gray">{mod.lessons?.length || 0} lessons</Badge>
                    </button>
                    <button onClick={() => setModal({ type: "lesson", moduleId: mod.id })}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1A73E8]/10 text-[#1A73E8] text-xs font-semibold hover:bg-[#1A73E8]/20">
                      <Plus size={12} />Lesson
                    </button>
                    <button onClick={() => handleDeleteModule(mod.id)} className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {expanded[mod.id] && (
                    <div className="divide-y divide-[#F4F7FB]">
                      {(!mod.lessons || mod.lessons.length === 0) ? (
                        <p className="text-xs text-slate-400 text-center py-4">No lessons. Click + Lesson to add.</p>
                      ) : (
                        mod.lessons.map((lesson) => {
                          const Icon = LESSON_ICONS[lesson.lesson_type] || AlignLeft;
                          const color = LESSON_COLORS[lesson.lesson_type] || "text-slate-500 bg-slate-100";
                          return (
                            <div key={lesson.id} className="flex items-center gap-3 px-5 py-3 hover:bg-[#F4F7FB]/50 transition-colors group">
                              <GripVertical size={14} className="text-slate-200 cursor-grab" />
                              <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                                <Icon size={13} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[#121212] truncate">{lesson.title}</p>
                                <p className="text-[10px] text-slate-400 capitalize">{lesson.lesson_type}{lesson.duration_minutes ? ` · ${lesson.duration_minutes} min` : ""}{lesson.is_preview ? " · Free preview" : ""}</p>
                              </div>
                              <button onClick={() => handleDeleteLesson(mod.id, lesson.id)}
                                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all">
                                <Trash2 size={13} />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              ))
            )}

            {/* Quizzes */}
            <SectionCard icon={ClipboardList} iconColor="text-violet-600" title="Quizzes" count={quizzes.length}
              onAdd={() => setModal({ type: "quiz" })} addLabel="Add Quiz">
              {quizzes.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-2">No quizzes yet.</p>
              ) : (
                <div className="space-y-2">
                  {quizzes.map((q) => (
                    <div key={q.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FB] group">
                      <ClipboardList size={15} className="text-violet-600 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#121212] truncate">{q.title}</p>
                        <p className="text-[10px] text-slate-400">{q.questions?.length || 0} questions · Pass {q.passing_score}%{q.time_limit_minutes ? ` · ${q.time_limit_minutes} min` : ""}</p>
                      </div>
                      <button onClick={async () => { await deleteQuiz(token, courseId, q.id); setQuizzes((qs) => qs.filter((x) => x.id !== q.id)); }}
                        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>

            {/* Assignments */}
            <SectionCard icon={FileEdit} iconColor="text-emerald-600" title="Assignments" count={assignments.length}
              onAdd={() => setModal({ type: "assignment" })} addLabel="Add Assignment">
              {assignments.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-2">No assignments yet.</p>
              ) : (
                <div className="space-y-2">
                  {assignments.map((a) => (
                    <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FB] group">
                      <FileEdit size={15} className="text-emerald-600 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#121212] truncate">{a.title}</p>
                        <p className="text-[10px] text-slate-400">Max {a.max_score} pts{a.due_days ? ` · Due in ${a.due_days} days` : ""}</p>
                      </div>
                      <button onClick={async () => { await deleteAssignment(token, courseId, a.id); setAssignments((as) => as.filter((x) => x.id !== a.id)); }}
                        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>
          </div>

          {/* Preview Panel */}
          {showPreview && (
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 h-fit sticky top-4">
              <h3 className="font-bold text-[#121212] mb-4 flex items-center gap-2"><Eye size={16} className="text-[#1A73E8]" />Curriculum Preview</h3>
              {modules.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">Add modules to see preview.</p>
              ) : (
                <div className="space-y-3">
                  {modules.map((mod, mi) => (
                    <div key={mod.id}>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Module {mi + 1} · {mod.title}</p>
                      <div className="space-y-1 pl-3 border-l-2 border-[#E2E8F0]">
                        {(mod.lessons || []).map((l) => {
                          const Icon = LESSON_ICONS[l.lesson_type] || AlignLeft;
                          return (
                            <div key={l.id} className="flex items-center gap-2 text-sm text-slate-600 py-0.5">
                              <Icon size={12} className="text-slate-400 flex-shrink-0" />
                              <span className="truncate">{l.title}</span>
                              {l.is_preview && <Badge color="blue">Free</Badge>}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  {quizzes.length > 0 && (
                    <div className="pt-2 border-t border-[#F4F7FB]">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Quizzes</p>
                      {quizzes.map((q) => <p key={q.id} className="text-sm text-slate-600 py-0.5 flex items-center gap-2"><ClipboardList size={12} className="text-violet-500" />{q.title}</p>)}
                    </div>
                  )}
                  {assignments.length > 0 && (
                    <div className="pt-2 border-t border-[#F4F7FB]">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Assignments</p>
                      {assignments.map((a) => <p key={a.id} className="text-sm text-slate-600 py-0.5 flex items-center gap-2"><FileEdit size={12} className="text-emerald-500" />{a.title}</p>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {modal?.type === "lesson" && (
        <LessonModal courseId={courseId} moduleId={modal.moduleId} token={token}
          onSave={(lesson) => handleLessonAdded(modal.moduleId, lesson)}
          onClose={() => setModal(null)} />
      )}
      {modal?.type === "quiz" && (
        <QuizModal courseId={courseId} token={token}
          onSave={(quiz) => setQuizzes((qs) => [...qs, quiz])}
          onClose={() => setModal(null)} />
      )}
      {modal?.type === "assignment" && (
        <AssignmentModal courseId={courseId} token={token}
          onSave={(a) => setAssignments((as) => [...as, a])}
          onClose={() => setModal(null)} />
      )}
    </DashboardLayout>
  );
}

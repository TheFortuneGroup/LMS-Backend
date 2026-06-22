"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getCourse } from "@/lib/services/courseService";
import { getStudentCurriculum } from "@/lib/services/curriculumService";
import { attemptQuiz, getQuizAttempts } from "@/lib/services/quizService";
import {
  uploadAssignmentFile, submitAssignment, getAssignmentSubmissions,
} from "@/lib/services/assignmentService";
import {
  ArrowLeft, PlayCircle, FileText, AlignLeft, ChevronDown, ChevronRight,
  CheckCircle2, Circle, ClipboardList, FileEdit, Upload, Award, Clock, Loader2,
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const toUrl = (p) => (!p ? null : p.startsWith("http") ? p : `${API}/${p.replace(/^\/+/, "")}`);
const extractFileName = (path) => path?.split("/").pop()?.split("?")[0] || "";
const isUuidFileName = (name) => /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}(\.[a-zA-Z0-9]+)?$/.test(name);

const LESSON_ICON = { video: PlayCircle, pdf: FileText, text: AlignLeft };

const TABS = [
  { id: "content", label: "Course Content", icon: PlayCircle },
  { id: "quizzes", label: "Quizzes", icon: ClipboardList },
  { id: "assignments", label: "Assignments", icon: FileEdit },
];

function LessonViewer({ lesson }) {
  if (!lesson) return <p className="text-sm text-slate-500">Select a lesson to begin.</p>;
  if (lesson.lesson_type === "video") {
    const src = toUrl(lesson.content);
    const filename = extractFileName(lesson.content);
    const fileLabel = filename && isUuidFileName(filename) ? "Lesson video file" : filename || "Video file";
    return src ? (
      <div className="space-y-3">
        <div className="overflow-hidden rounded-[28px] bg-black shadow-xl shadow-slate-900/10">
          <video controls className="w-full h-[min(520px,70vh)] object-cover bg-black">
            <source src={src} />
          </video>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-slate-500">
          <span className="font-medium text-slate-700">File: {fileLabel}</span>
          <span>{lesson.duration_minutes ? `${lesson.duration_minutes} min` : "Video lesson"}</span>
        </div>
      </div>
    ) : <p className="text-sm text-slate-500">No video uploaded yet.</p>;
  }
  if (lesson.lesson_type === "pdf") {
    const src = toUrl(lesson.content);
    return src ? (
      <div className="space-y-2">
        <iframe src={src} className="w-full h-[70vh] rounded-2xl border border-slate-200" />
        <a href={src} target="_blank" rel="noopener noreferrer" className="inline-block text-xs font-semibold text-[#1A73E8] hover:underline">
          Open PDF in new tab
        </a>
      </div>
    ) : <p className="text-sm text-slate-500">No PDF uploaded yet.</p>;
  }
  return <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{lesson.content || "No content yet."}</p>;
}

function QuizPlayer({ token, quiz }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setAnswers({});
    setResult(null);
    getQuizAttempts(token, quiz.id)
      .then((loadedAttempts) => {
        setAttempts(loadedAttempts);
        if (loadedAttempts?.length > 0) {
          setResult(loadedAttempts[0]);
        }
      })
      .catch(() => {});
  }, [quiz.id, token]);

  const submit = async () => {
    setSubmitting(true);
    try {
      const res = await attemptQuiz(token, quiz.id, answers);
      setResult(res);
      setAttempts((prev) => [res, ...prev]);
    } catch (e) { alert(e.message); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-[#121212]">{quiz.title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Passing score {quiz.passing_score}% {quiz.time_limit_minutes ? `· ${quiz.time_limit_minutes} min` : ""}
          </p>
        </div>
        {attempts[0] && (
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${attempts[0].passed ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"}`}>
            Last: {attempts[0].score}/{attempts[0].total_points} {attempts[0].passed ? "· Passed" : ""}
          </span>
        )}
      </div>

      {result ? (
        <div className={`rounded-xl p-4 ${result.passed ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
          <p className="font-semibold text-sm">Score: {result.score}/{result.total_points} — {result.passed ? "Passed 🎉" : "Not passed"}</p>
          <button onClick={() => setResult(null)} className="mt-3 text-xs font-semibold text-[#1A73E8] hover:underline">Retake quiz</button>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {quiz.questions.map((q, i) => {
              let options = [];
              try { options = JSON.parse(q.options || "[]"); } catch {}
              return (
                <div key={q.id} className="border border-slate-100 rounded-xl p-4">
                  <p className="text-sm font-semibold text-[#121212] mb-2">{i + 1}. {q.question_text}</p>
                  <div className="space-y-1.5">
                    {options.map((opt, oi) => (
                      <label key={oi} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                        <input
                          type="radio"
                          name={q.id}
                          checked={answers[q.id] === opt}
                          onChange={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                          className="accent-[#1A73E8]"
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <button
            onClick={submit}
            disabled={submitting || quiz.questions.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold hover:bg-[#1558b0] disabled:opacity-50 flex items-center gap-2"
          >
            {submitting && <Loader2 size={14} className="animate-spin" />} Submit Quiz
          </button>
        </>
      )}
    </div>
  );
}

function AssignmentPanel({ token, assignment }) {
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getAssignmentSubmissions(token, assignment.id).then(setSubmissions).catch(() => {});
  }, [assignment.id]);

  const submit = async () => {
    setSubmitting(true);
    try {
      let file_path = null;
      if (file) { const r = await uploadAssignmentFile(token, assignment.id, file); file_path = r.path; }
      const sub = await submitAssignment(token, assignment.id, { notes, file_path });
      setSubmissions((prev) => [sub, ...prev]);
      setNotes(""); setFile(null);
    } catch (e) { alert(e.message); }
    finally { setSubmitting(false); }
  };

  const latest = submissions[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
      <div>
        <h3 className="font-bold text-[#121212]">{assignment.title}</h3>
        <p className="text-sm text-slate-600 mt-1">{assignment.description}</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Award size={12} /> Max {assignment.max_score} pts</span>
          {assignment.due_days != null && <span className="flex items-center gap-1"><Clock size={12} /> Due in {assignment.due_days} days</span>}
        </div>
        {assignment.file_path && (
          <a href={toUrl(assignment.file_path)} target="_blank" className="inline-block mt-2 text-xs font-semibold text-[#1A73E8] hover:underline">
            Download assignment sheet
          </a>
        )}
      </div>

      {latest && (
        <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-sm">
          <p className="font-semibold text-[#121212]">Your latest submission</p>
          <p className="text-slate-600 mt-1">{latest.notes || "(no notes)"}</p>
          {latest.grade != null ? (
            <p className="mt-2 text-emerald-600 font-semibold">Graded: {latest.grade}/{assignment.max_score}</p>
          ) : (
            <p className="mt-2 text-amber-600 font-semibold">Awaiting grading</p>
          )}
          {latest.feedback && <p className="text-slate-500 mt-1">Feedback: {latest.feedback}</p>}
        </div>
      )}

      <div className="space-y-2">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Notes for your instructor (optional)…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] resize-none"
        />
        <label className="flex items-center gap-2 text-sm text-slate-500 cursor-pointer">
          <Upload size={14} />
          {file ? file.name : "Attach file (optional)"}
          <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
        </label>
        <button
          onClick={submit}
          disabled={submitting}
          className="px-5 py-2.5 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold hover:bg-[#1558b0] disabled:opacity-50 flex items-center gap-2"
        >
          {submitting && <Loader2 size={14} className="animate-spin" />} Submit Assignment
        </button>
      </div>
    </div>
  );
}

export default function LearnPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();
  const [course, setCourse] = useState(null);
  const [curriculum, setCurriculum] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("content");
  const [openModules, setOpenModules] = useState({});
  const [activeLesson, setActiveLesson] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [activeAssignment, setActiveAssignment] = useState(null);

  useEffect(() => {
    if (!token) return;
    getCourse(token, id).then(setCourse).catch(() => {});
    getStudentCurriculum(token, id)
      .then((data) => {
        setCurriculum(data);
        const firstModule = data.modules[0];
        if (firstModule) {
          setOpenModules({ [firstModule.id]: true });
          if (firstModule.lessons[0]) setActiveLesson(firstModule.lessons[0]);
        }
        if (data.quizzes[0]) setActiveQuiz(data.quizzes[0]);
        if (data.assignments[0]) setActiveAssignment(data.assignments[0]);
      })
      .catch((e) => setError(e.message || "Unable to load course content."));
  }, [token, id]);

  const toggleModule = (mid) => setOpenModules((p) => ({ ...p, [mid]: !p[mid] }));

  return (
    <DashboardLayout>
      <div className="w-full">
        <button onClick={() => router.push("/courses/my-courses")} className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-[#1A73E8] mb-4">
          <ArrowLeft size={15} /> Back to My Courses
        </button>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#121212] mb-2 tracking-tight">{course?.title || "Loading…"}</h1>
        <p className="text-base text-slate-600 mb-6">{course?.instructor?.name}</p>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700 text-sm">{error}</div>
        )}

        {!error && (
          <>
            <div className="flex items-center gap-2 mb-6 border-b border-slate-200">
              {TABS.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
                      tab === t.id ? "border-[#1A73E8] text-[#1A73E8]" : "border-transparent text-slate-500 hover:text-[#121212]"
                    }`}
                  >
                    <Icon size={15} /> {t.label}
                  </button>
                );
              })}
            </div>

            {!curriculum ? (
              <p className="text-sm text-slate-500">Loading course content…</p>
            ) : tab === "content" ? (
              <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-6">
                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm h-fit">
                  {curriculum.modules.length === 0 && (
                    <p className="p-5 text-sm text-slate-500">No modules published yet.</p>
                  )}
                  {curriculum.modules.map((m) => (
                    <div key={m.id} className="border-b border-slate-100 last:border-0">
                      <button onClick={() => toggleModule(m.id)} className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold text-[#121212] hover:bg-slate-50 transition-colors">
                        {m.title}
                        {openModules[m.id] ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                      </button>
                      {openModules[m.id] && (
                        <div className="pb-2">
                          {m.lessons.map((l) => {
                            const Icon = LESSON_ICON[l.lesson_type] || AlignLeft;
                            const active = activeLesson?.id === l.id;
                            return (
                              <button
                                key={l.id}
                                onClick={() => setActiveLesson(l)}
                                className={`w-full flex items-center gap-2 px-4 py-3 text-sm text-left ${active ? "bg-[#1A73E8]/10 text-[#1A73E8] font-semibold" : "text-slate-600 hover:bg-slate-50"}`}
                              >
                                <Icon size={13} className="shrink-0" />
                                <span className="flex-1 truncate">{l.title}</span>
                                {l.duration_minutes ? <span className="text-[10px] text-slate-400">{l.duration_minutes}m</span> : null}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  {activeLesson && <h2 className="text-2xl font-bold text-[#121212] mb-3">{activeLesson.title}</h2>}
                  <LessonViewer lesson={activeLesson} />
                </div>
              </div>
            ) : tab === "quizzes" ? (
              curriculum.quizzes.length === 0 ? (
                <p className="text-sm text-slate-500">No quizzes available for this course yet.</p>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden h-fit">
                    {curriculum.quizzes.map((q) => (
                      <button
                        key={q.id}
                        onClick={() => setActiveQuiz(q)}
                        className={`w-full flex items-center gap-2 px-4 py-3 text-sm text-left border-b border-slate-50 last:border-0 ${activeQuiz?.id === q.id ? "bg-[#1A73E8]/10 text-[#1A73E8] font-semibold" : "text-slate-600 hover:bg-slate-50"}`}
                      >
                        <ClipboardList size={14} className="shrink-0" /> <span className="truncate">{q.title}</span>
                      </button>
                    ))}
                  </div>
                  {activeQuiz && <QuizPlayer token={token} quiz={activeQuiz} />}
                </div>
              )
            ) : curriculum.assignments.length === 0 ? (
              <p className="text-sm text-slate-500">No assignments available for this course yet.</p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden h-fit">
                  {curriculum.assignments.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setActiveAssignment(a)}
                      className={`w-full flex items-center gap-2 px-4 py-3 text-sm text-left border-b border-slate-50 last:border-0 ${activeAssignment?.id === a.id ? "bg-[#1A73E8]/10 text-[#1A73E8] font-semibold" : "text-slate-600 hover:bg-slate-50"}`}
                    >
                      <FileEdit size={14} className="shrink-0" /> <span className="truncate">{a.title}</span>
                    </button>
                  ))}
                </div>
                {activeAssignment && <AssignmentPanel token={token} assignment={activeAssignment} />}
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

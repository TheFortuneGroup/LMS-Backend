"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ImageIcon, DollarSign, Clock, BarChart3, Tag,
  ChevronDown, Check, X, Loader2, Upload,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { createCourse, updateCourse, getCourse } from "@/lib/services/courseService";
import { uploadFile } from "@/lib/services/curriculumService";

const LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const CATEGORIES = [
  { id: "a397441e-e8e9-4877-a77d-fcda7b6dd187", label: "Development" },
  { id: "b1a2c3d4-1234-4abc-9def-1234567890ab", label: "Data Science" },
  { id: "c2b3d4e5-2345-4bcd-8efa-2345678901bc", label: "Design" },
  { id: "d3c4e5f6-3456-4cde-7fab-3456789012cd", label: "Cloud" },
  { id: "e4d5f6a7-4567-4def-6abc-4567890123de", label: "Marketing" },
  { id: "f5e6a7b8-5678-4efa-5bcd-5678901234ef", label: "Business" },
];

function CategoryDropdown({ selected, onChange }) {
  const [open, setOpen] = useState(false);
  const toggle = (id) => onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
  const selectedLabels = CATEGORIES.filter((c) => selected.includes(c.id));
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-left focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all">
        <span className="flex-1 flex flex-wrap gap-1.5 min-h-[20px]">
          {selectedLabels.length === 0 ? (
            <span className="text-slate-400">Select categories</span>
          ) : selectedLabels.map((c) => (
            <span key={c.id} className="flex items-center gap-1 bg-[#1A73E8]/10 text-[#1A73E8] text-xs font-semibold px-2 py-0.5 rounded-full">
              {c.label}
              <X size={12} className="cursor-pointer hover:text-red-500" onClick={(e) => { e.stopPropagation(); toggle(c.id); }} />
            </span>
          ))}
        </span>
        <ChevronDown size={16} className={`text-slate-400 transition-transform flex-shrink-0 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute z-20 mt-1 w-full bg-white rounded-xl border border-slate-200 shadow-lg p-1">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" onClick={() => toggle(c.id)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-[#F4F7FB] transition-colors">
              <span className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${selected.includes(c.id) ? "bg-[#1A73E8] border-[#1A73E8]" : "border-slate-300"}`}>
                {selected.includes(c.id) && <Check size={11} className="text-white" />}
              </span>
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#121212] mb-1.5">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function CreateCourseForm() {
  const { token } = useAuth();
  const router = useRouter();
  const thumbRef = useRef(null);
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const [form, setForm] = useState({
    title: "", description: "", price: "0", level: "beginner",
    duration_minutes: "", category_ids: [],
  });
  const [thumbFile, setThumbFile] = useState(null);
  const [thumbPreview, setThumbPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(!!editId);

  useEffect(() => {
    if (!token || !editId) return;
    getCourse(token, editId)
      .then((course) => {
        setForm({
          title: course.title || "",
          description: course.description || "",
          price: String(course.price ?? "0"),
          level: course.level || "beginner",
          duration_minutes: course.duration_minutes != null ? String(course.duration_minutes) : "",
          category_ids: (course.categories || []).map((c) => c.id),
        });
        if (course.thumbnail_url) {
          setThumbPreview(
            course.thumbnail_url.startsWith("http")
              ? course.thumbnail_url
              : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/${course.thumbnail_url.replace(/^\/+/, "")}`
          );
        }
      })
      .catch((err) => setApiError(err.message || "Unable to load course."))
      .finally(() => setLoading(false));
  }, [token, editId]);

  const upd = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: null })); };

  const onThumb = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setThumbFile(file);
    setThumbPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.level) e.level = "Level is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setApiError("");
    try {
      const payload = {
        title: form.title,
        description: form.description || null,
        price: parseFloat(form.price) || 0,
        level: form.level,
        duration_minutes: form.duration_minutes ? parseInt(form.duration_minutes) : null,
        category_ids: form.category_ids,
      };

      const course = editId
        ? await updateCourse(token, editId, payload)
        : await createCourse(token, payload);

      // Upload thumbnail if a new one was chosen
      if (thumbFile) {
        const { path } = await uploadFile(token, course.id, "thumbnails", thumbFile);
        await updateCourse(token, course.id, { thumbnail_url: path });
      }

      // Go to curriculum builder
      router.push(`/courses/curriculum/${course.id}`);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const inputCls = (err) =>
    `w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#121212] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 focus:border-[#1A73E8] transition-all ${err ? "border-red-400" : "border-slate-200"}`;

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-sm text-[#6B7280] py-16 text-center">Loading course…</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="w-full">
        <div className="mb-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-blue-50 to-indigo-50 p-6">
          <span className="inline-flex items-center rounded-full bg-[#1A73E8]/10 px-3 py-1 text-xs font-medium text-[#1A73E8]">Step 1 of 2</span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#121212]">{editId ? "Edit Course Details" : "Course Details"}</h1>
          <p className="mt-1 text-sm text-slate-500">{editId ? "Update the basics, then continue to the curriculum." : "Fill in the basics. You'll build the curriculum next."}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            {/* Thumbnail */}
            <div>
              <label className="block text-sm font-semibold text-[#121212] mb-1.5">Course Thumbnail</label>
              <div
                onClick={() => thumbRef.current?.click()}
                className="relative w-full h-44 rounded-2xl border-2 border-dashed border-slate-200 hover:border-[#1A73E8] overflow-hidden cursor-pointer transition-colors bg-[#F4F7FB]/50 flex items-center justify-center group"
              >
                {thumbPreview ? (
                  <img src={thumbPreview} alt="thumb" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-[#1A73E8]">
                    <ImageIcon size={28} />
                    <span className="text-sm font-medium">Click or drag to upload thumbnail</span>
                    <span className="text-xs">PNG, JPG, WebP</span>
                  </div>
                )}
                {thumbPreview && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Upload size={24} className="text-white" />
                  </div>
                )}
              </div>
              <input ref={thumbRef} type="file" accept="image/*" className="hidden" onChange={onThumb} />
            </div>

            <Field label="Course Title" required error={errors.title}>
              <input type="text" value={form.title} onChange={upd("title")} placeholder="e.g. The Complete React Developer Course" className={inputCls(errors.title)} />
            </Field>

            <Field label="Description">
              <textarea value={form.description} onChange={upd("description")} rows={4} placeholder="What will students learn?" className={`${inputCls(false)} resize-none`} />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Field label="Price ($)" required>
                <div className="relative">
                  <DollarSign size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="number" min="0" step="0.01" value={form.price} onChange={upd("price")} className={`${inputCls(false)} pl-9`} />
                </div>
              </Field>
              <Field label="Duration (min)">
                <div className="relative">
                  <Clock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="number" min="0" value={form.duration_minutes} onChange={upd("duration_minutes")} placeholder="e.g. 300" className={`${inputCls(false)} pl-9`} />
                </div>
              </Field>
              <Field label="Level" required error={errors.level}>
                <div className="relative">
                  <BarChart3 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <select value={form.level} onChange={upd("level")} className={`${inputCls(errors.level)} pl-9 appearance-none cursor-pointer`}>
                    {LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
                  </select>
                  <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </Field>
            </div>

            <Field label="Categories">
              <CategoryDropdown selected={form.category_ids} onChange={(v) => setForm((f) => ({ ...f, category_ids: v }))} />
            </Field>
          </div>

          {apiError && <p className="text-sm text-red-500 bg-red-50 px-4 py-2.5 rounded-xl">{apiError}</p>}

          <div className="flex items-center gap-3 pb-6">
            <button type="button" onClick={() => router.back()} className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-[#121212] hover:bg-slate-50 transition-all">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1558b0] text-white font-semibold text-sm disabled:opacity-60 transition-all">
              {saving && <Loader2 size={15} className="animate-spin" />}
              {saving ? "Saving…" : editId ? "Save Changes →" : "Save & Build Curriculum →"}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default function CreateCoursePage() {
  return (
    <Suspense fallback={<DashboardLayout><p className="text-sm text-[#6B7280] py-16 text-center">Loading…</p></DashboardLayout>}>
      <CreateCourseForm />
    </Suspense>
  );
}

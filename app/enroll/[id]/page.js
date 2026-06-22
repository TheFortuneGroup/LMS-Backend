"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { enrollCourse } from "@/lib/services/enrollmentService";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function EnrollPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleEnroll = async () => {
    if (!token) {
      router.push("/login");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await enrollCourse(token, { course_id: id, amount_paid: 0 });
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Enrollment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#F4F7FB] py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="mb-6">
            <p className="text-sm font-semibold text-[#1A73E8] uppercase tracking-widest">Enrollment</p>
            <h1 className="mt-3 text-3xl font-extrabold text-[#121212]">Enroll in this course</h1>
            <p className="mt-2 text-sm text-slate-500">Confirm your enrollment and complete the registration for course ID {id}.</p>
          </div>

          {success ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
              <p className="font-semibold">Enrollment successful!</p>
              <p className="mt-2 text-sm text-slate-700">You can now access the course from My Courses.</p>
              <button
                type="button"
                onClick={() => router.push("/courses/my-courses")}
                className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1558b0] transition-colors"
              >
                Go to My Courses
              </button>
            </div>
          ) : (
            <>
              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6 mb-6">
                <p className="text-sm text-slate-600">Course ID</p>
                <p className="mt-2 text-lg font-semibold text-[#121212] break-all">{id}</p>
              </div>

              {error && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700 mb-6">
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={handleEnroll}
                disabled={loading}
                className="w-full rounded-2xl bg-[#1A73E8] px-5 py-3 text-base font-semibold text-white shadow-lg shadow-[#1A73E8]/20 transition-all duration-200 hover:bg-[#1558b0] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Enrolling..." : "Confirm Enrollment"}
              </button>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

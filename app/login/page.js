"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      router.push(user.role === "teacher" ? "/teacher/dashboard" : "/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#F4F7FB]">
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-blue-400 to-blue-200">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
          alt="Learning"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col justify-center px-16 text-white max-w-xl">
          <span className="text-white font-extrabold text-3xl tracking-tight">
            skill<span className="text-[#1A73E8]">ify</span>
          </span>
          <h1 className="text-5xl font-bold leading-tight mb-6 mt-4">
            Learn Skills That<br />Accelerate Your Career
          </h1>
          <p className="text-lg text-blue-50 mb-10 leading-relaxed">
            Join thousands of learners mastering in-demand skills through expert-led courses, hands-on projects, and certifications.
          </p>
          <div className="flex gap-8">
            <div><h3 className="text-3xl font-bold">1200+</h3><p className="text-blue-100">Courses</p></div>
            <div><h3 className="text-3xl font-bold">15K+</h3><p className="text-blue-100">Students</p></div>
            <div><h3 className="text-3xl font-bold">300+</h3><p className="text-blue-100">Instructors</p></div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold text-[#121212]">Welcome Back</h2>
            <p className="text-gray-500 mt-2">Sign in to continue your learning journey.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-sm font-medium">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 bg-red-50 px-4 py-2.5 rounded-xl">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition disabled:opacity-60"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="text-center mt-6 text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-blue-600 font-medium">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

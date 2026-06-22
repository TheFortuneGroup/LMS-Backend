"use client";

import { useState, useMemo, useEffect } from "react";
import Hero from "@/components/Hero";
import FiltersBar from "@/components/FiltersBar";
import CoursesGrid from "@/components/CoursesGrid";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { getCourses } from "@/lib/services/courseService";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const toImg = (p) => !p ? "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop" : p.startsWith("http") ? p : `${API}/${p.replace(/^\/+/, "")}`;
const mapCourse = (c) => ({
  id: c.id,
  title: c.title,
  description: c.description || "",
  category: c.categories?.[0]?.name || "General",
  difficulty: c.level ? c.level[0].toUpperCase() + c.level.slice(1) : "Beginner",
  instructor: c.instructor?.name || "Unknown",
  rating: c.avg_rating || 0,
  students: c.total_enrollments || 0,
  duration: c.duration_minutes ? Math.round(c.duration_minutes / 60) : 0,
  price: parseFloat(c.price) || 0,
  image: toImg(c.thumbnail_url),
  createdAt: c.created_at,
});

const priceInRange = (price, range) => {
  switch (range) {
    case "Under $50":
      return price < 50;
    case "$50-$80":
      return price >= 50 && price <= 80;
    case "$80-$100":
      return price > 80 && price <= 100;
    case "$100+":
      return price > 100;
    default:
      return true;
  }
};

const durationInRange = (duration, range) => {
  switch (range) {
    case "0-20h":
      return duration <= 20;
    case "20-40h":
      return duration > 20 && duration <= 40;
    case "40-60h":
      return duration > 40 && duration <= 60;
    case "60h+":
      return duration > 60;
    default:
      return true;
  }
};

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "All",
    difficulty: "All",
    duration: "All",
    price: "All",
    sort: "Most Popular",
  });

  useEffect(() => {
    getCourses("?limit=100")
      .then((data) => setCourses((data.items || []).map(mapCourse)))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredCourses = useMemo(() => {
    let result = courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        filters.category === "All" || course.category === filters.category;

      const matchesDifficulty =
        filters.difficulty === "All" || course.difficulty === filters.difficulty;

      const matchesDuration = durationInRange(course.duration, filters.duration);
      const matchesPrice = priceInRange(course.price, filters.price);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDifficulty &&
        matchesDuration &&
        matchesPrice
      );
    });

    switch (filters.sort) {
      case "Highest Rated":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "Price: Low to High":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "Newest":
        result = [...result].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      default:
        result = [...result].sort((a, b) => b.students - a.students);
    }

    return result;
  }, [courses, searchTerm, filters]);

  return (

    <DashboardLayout>
      <div className="min-h-screen bg-[#F4F7FB] space-y-8">
        <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* <FeaturedCarousel courses={[...courses].sort((a, b) => b.rating - a.rating).slice(0, 6)} /> */}

        <FiltersBar
          filters={filters}
          setFilters={setFilters}
          resultCount={filteredCourses.length}
        />

        <CoursesGrid courses={loading ? [] : filteredCourses} />
        {loading && <p className="text-center text-sm text-slate-400">Loading courses…</p>}
      </div>
    </DashboardLayout>
  );
}
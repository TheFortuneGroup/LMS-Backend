import { SlidersHorizontal, X } from "lucide-react";
import {
  categories,
  difficulties,
  durations,
  priceRanges,
  sortOptions,
} from "@/data/courses";

function Select({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1.5 min-w-[140px]">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#121212] focus:outline-none focus:ring-2 focus:ring-[#1A73E8] focus:border-[#1A73E8] transition-all cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function FiltersBar({ filters, setFilters, resultCount }) {
  const update = (key) => (value) => setFilters((f) => ({ ...f, [key]: value }));

  const reset = () =>
    setFilters({
      category: "All",
      difficulty: "All",
      duration: "All",
      price: "All",
      sort: "Most Popular",
    });

  const hasActiveFilters =
    filters.category !== "All" ||
    filters.difficulty !== "All" ||
    filters.duration !== "All" ||
    filters.price !== "All";

  return (
    <section className="bg-white max-w-4xl rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6 animate-fade-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-[#121212] font-bold">
          <SlidersHorizontal className="w-5 h-5 text-[#1A73E8]" />
          Filters
          <span className="text-sm font-normal text-slate-400">
            ({resultCount} courses)
          </span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={reset}
            className="flex items-center gap-1 text-sm font-medium text-[#1A73E8] hover:text-[#1558b0] transition-colors"
          >
            <X className="w-4 h-4" />
            Clear filters
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-4">
        <Select label="Category" value={filters.category} onChange={update("category")} options={categories} />
        <Select label="Difficulty" value={filters.difficulty} onChange={update("difficulty")} options={difficulties} />
        <Select label="Duration" value={filters.duration} onChange={update("duration")} options={durations} />
        <Select label="Price" value={filters.price} onChange={update("price")} options={priceRanges} />
        <Select label="Sort By" value={filters.sort} onChange={update("sort")} options={sortOptions} />
      </div>
    </section>
  );
}
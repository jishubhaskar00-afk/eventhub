"use client";

import React from "react";
import { Search, MapPin, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface EventFiltersProps {
  search: string;
  setSearch: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
  city: string;
  setCity: (val: string) => void;
  priceType: "all" | "free" | "paid";
  setPriceType: (val: "all" | "free" | "paid") => void;
  format: string;
  setFormat: (val: string) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
  categories: { id: string; name: string; slug: string }[];
  onReset: () => void;
}

const CITIES = [
  "All Cities",
  "Bangalore",
  "Mumbai",
  "New Delhi",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
];

export default function EventFilters({
  search,
  setSearch,
  category,
  setCategory,
  city,
  setCity,
  priceType,
  setPriceType,
  format,
  setFormat,
  sortBy,
  setSortBy,
  categories,
  onReset,
}: EventFiltersProps) {
  const hasActiveFilters =
    search ||
    category !== "all" ||
    city !== "all" ||
    priceType !== "all" ||
    format !== "all" ||
    sortBy !== "upcoming";

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Top Search & Primary Filters */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* Search Input */}
        <div className="relative md:col-span-5">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by event title, artist, or keyword..."
            className="pl-10 h-11 bg-slate-50/70 border-slate-200 focus:bg-white"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* City Filter */}
        <div className="relative md:col-span-3">
          <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            {CITIES.map((c) => (
              <option key={c} value={c === "All Cities" ? "all" : c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Category Dropdown */}
        <div className="md:col-span-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug || c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By Dropdown */}
        <div className="md:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="upcoming">Upcoming Date</option>
            <option value="popularity">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Secondary Quick Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-500 mr-1">Format:</span>
          {["all", "OFFLINE", "ONLINE"].map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`rounded-full px-3 py-1 font-medium transition ${
                format === f
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f === "all" ? "Any Format" : f === "ONLINE" ? "Online / Virtual" : "In-Person"}
            </button>
          ))}

          <span className="font-semibold text-slate-500 ml-3 mr-1">Price:</span>
          {[
            { id: "all", label: "Any Price" },
            { id: "free", label: "Free Events" },
            { id: "paid", label: "Paid Tickets" },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setPriceType(p.id as any)}
              className={`rounded-full px-3 py-1 font-medium transition ${
                priceType === p.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 h-8 gap-1"
          >
            <X className="h-3.5 w-3.5" />
            Clear All Filters
          </Button>
        )}
      </div>
    </div>
  );
}

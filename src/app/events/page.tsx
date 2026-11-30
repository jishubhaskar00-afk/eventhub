"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Compass, Calendar, SlidersHorizontal, AlertCircle, Loader2 } from "lucide-react";
import EventCard from "@/components/events/EventCard";
import EventFilters from "@/components/events/EventFilters";
import { EventItem } from "@/types";

function ExploreEventsContent() {
  const searchParams = useSearchParams();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [city, setCity] = useState(searchParams.get("city") || "all");
  const [priceType, setPriceType] = useState<"all" | "free" | "paid">(
    (searchParams.get("priceType") as any) || "all"
  );
  const [format, setFormat] = useState(searchParams.get("format") || "all");
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") || "upcoming");

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.set("search", search);
      if (category !== "all") query.set("category", category);
      if (city !== "all") query.set("city", city);
      if (priceType !== "all") query.set("priceType", priceType);
      if (format !== "all") query.set("format", format);
      if (sortBy) query.set("sortBy", sortBy);

      const res = await fetch(`/api/events?${query.toString()}`);
      const data = await res.json();
      setEvents(data.events || []);
      setCategories(data.categories || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [search, category, city, priceType, format, sortBy]);

  const handleReset = () => {
    setSearch("");
    setCategory("all");
    setCity("all");
    setPriceType("all");
    setFormat("all");
    setSortBy("upcoming");
  };

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6">
      {/* Page Header */}
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Explore Events
        </h1>
        <p className="text-sm sm:text-base text-slate-500">
          Discover conferences, concerts, workshops, and gatherings tailored to your interests.
        </p>
      </div>

      {/* Multi-facet Filter Component */}
      <EventFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        city={city}
        setCity={setCity}
        priceType={priceType}
        setPriceType={setPriceType}
        format={format}
        setFormat={setFormat}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={categories}
        onReset={handleReset}
      />

      {/* Event Grid & Results Count */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-semibold text-slate-700">
            Showing <span className="text-indigo-600">{events.length}</span> events
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-3">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            <p className="text-sm text-slate-500">Finding upcoming experiences...</p>
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Compass className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No events found matching your criteria</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              Try adjusting your search terms, changing the city filter, or removing category constraints.
            </p>
            <button
              onClick={handleReset}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-4"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExploreEventsPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-24 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto" />
        </div>
      }
    >
      <ExploreEventsContent />
    </Suspense>
  );
}


import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { dbService } from "@/lib/db/store";

export default async function CategoriesPage() {
  const categories = await dbService.getCategories();
  const events = await dbService.getEvents();

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6">
      <div className="mb-10 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Browse by Category
        </h1>
        <p className="text-slate-500 text-sm sm:text-base">
          Find gatherings, workshops, concerts, and conventions sorted by domain.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const count = events.filter(
            (e) => e.categoryId === cat.id || e.categoryName?.toLowerCase() === cat.name.toLowerCase()
          ).length;

          return (
            <Link
              key={cat.id}
              href={`/events?category=${cat.slug || cat.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:shadow-xl"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shadow-inner">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {cat.description || "Discover events and conferences"}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-indigo-600">
                <span>{count} {count === 1 ? "Event" : "Events"}</span>
                <span className="flex items-center gap-1">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

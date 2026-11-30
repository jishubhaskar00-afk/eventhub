import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, Tag, ArrowRight, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";
import { EventItem } from "@/types";

export default function EventCard({ event }: { event: EventItem }) {
  const isFree = event.minPrice === 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200">
      {/* Banner Media */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
        <img
          src={
            event.bannerImage ||
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
          }
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge className="bg-slate-900/80 backdrop-blur-md text-white border-none text-[11px] font-medium shadow-sm">
            {event.categoryName || "Event"}
          </Badge>

          {event.format === "ONLINE" && (
            <Badge className="bg-emerald-600/90 backdrop-blur-md text-white border-none text-[11px] font-medium gap-1 shadow-sm">
              <Video className="h-3 w-3" />
              Online
            </Badge>
          )}

          {event.isFeatured && (
            <Badge className="bg-amber-500 backdrop-blur-md text-white border-none text-[11px] font-bold shadow-sm">
              Featured
            </Badge>
          )}
        </div>

        {/* Pricing Badge */}
        <div className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900 shadow-md backdrop-blur-sm">
          {isFree ? (
            <span className="text-emerald-600">Free</span>
          ) : (
            <span>
              From {formatCurrency(event.minPrice)}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Date Time info */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(event.startDateTime)} • {formatTime(event.startDateTime)}</span>
        </div>

        {/* Title */}
        <h3 className="line-clamp-2 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
          <Link href={`/events/${event.slug || event.id}`}>
            {event.title}
          </Link>
        </h3>

        {/* Short Description */}
        <p className="mt-2 line-clamp-2 text-sm text-slate-500 leading-relaxed">
          {event.shortDescription || event.description}
        </p>

        {/* Venue / Location */}
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span className="truncate">
            {event.format === "ONLINE"
              ? "Live Interactive Stream"
              : event.venue
              ? `${event.venue.name}, ${event.venue.city}`
              : "Venue TBA"}
          </span>
        </div>

        {/* Footer info & CTA */}
        <div className="mt-5 border-t border-slate-100 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-[10px] font-semibold text-slate-700">
              {event.organizer.name.charAt(0)}
            </div>
            <span className="text-xs text-slate-600 truncate max-w-[120px]">
              {event.organizer.organizationName || event.organizer.name}
            </span>
          </div>

          <Link href={`/events/${event.slug || event.id}`}>
            <Button
              size="sm"
              variant="outline"
              className="text-xs font-medium border-slate-200 hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all gap-1 rounded-lg"
            >
              Get Tickets
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

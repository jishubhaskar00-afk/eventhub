import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  MapPin,
  Clock,
  Video,
  Share2,
  Bookmark,
  ShieldCheck,
  Building,
  User,
  ArrowLeft,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import TicketSelector from "@/components/events/TicketSelector";
import { dbService } from "@/lib/db/store";
import { formatDate, formatTime } from "@/lib/utils";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await dbService.getEventByIdOrSlug(id);

  if (!event) {
    notFound();
  }

  return (
    <div className="pb-20">
      {/* Top Breadcrumb & Return */}
      <div className="bg-slate-100/60 border-b border-slate-200">
        <div className="container mx-auto px-4 py-3 sm:px-6">
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Events
          </Link>
        </div>
      </div>

      {/* Hero Banner Section */}
      <div className="relative aspect-[21/9] max-h-[460px] w-full overflow-hidden bg-slate-900">
        <img
          src={
            event.bannerImage ||
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80"
          }
          alt={event.title}
          className="h-full w-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        <div className="container absolute bottom-6 left-1/2 -translate-x-1/2 px-4 sm:px-6 text-white">
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge className="bg-indigo-600 text-white border-none font-semibold">
              {event.categoryName || "Event"}
            </Badge>
            {event.format === "ONLINE" && (
              <Badge className="bg-emerald-600 text-white border-none gap-1 font-semibold">
                <Video className="h-3 w-3" />
                Virtual Online Event
              </Badge>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-4xl drop-shadow-md">
            {event.title}
          </h1>
        </div>
      </div>

      {/* Main Content & Ticketing Column */}
      <div className="container mx-auto px-4 sm:px-6 mt-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Event Description, Agenda, Venue */}
          <div className="lg:col-span-7 space-y-8">
            {/* Quick Meta Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Date & Time</h4>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {formatDate(event.startDateTime)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatTime(event.startDateTime)} – {formatTime(event.endDateTime)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Location</h4>
                  {event.format === "ONLINE" ? (
                    <>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">Virtual Stream</p>
                      <p className="text-xs text-slate-500">Link provided upon ticket confirmation</p>
                    </>
                  ) : event.venue ? (
                    <>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">{event.venue.name}</p>
                      <p className="text-xs text-slate-500">{event.venue.address}, {event.venue.city}</p>
                    </>
                  ) : (
                    <p className="text-sm text-slate-600 mt-0.5">Venue details to be announced</p>
                  )}
                </div>
              </div>
            </div>

            {/* About Event */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900">About this Experience</h2>
              <div className="prose prose-slate max-w-none text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {event.description}
              </div>
            </div>

            {/* Organizer Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
                Hosted by
              </h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-base font-bold text-white shadow-md">
                    {event.organizer.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                      {event.organizer.organizationName || event.organizer.name}
                      <ShieldCheck className="h-4 w-4 text-indigo-600" />
                    </h4>
                    <p className="text-xs text-slate-500">{event.organizer.email}</p>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="text-xs">
                  Contact Host
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Ticket Purchase Widget */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <TicketSelector event={event} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

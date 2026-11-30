import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Calendar,
  DollarSign,
  Ticket,
  PlusCircle,
  QrCode,
  Users,
  Eye,
  TrendingUp,
  BarChart3,
  ExternalLink,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { dbService } from "@/lib/db/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function OrganizerDashboardPage() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "ORGANIZER" && user.role !== "ADMIN")) {
    redirect("/login");
  }

  const stats = await dbService.getOrganizerStats(user.id);
  const myEvents = await dbService.getEvents({ organizerId: user.id });

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <Badge variant="indigo" className="mb-1.5">Organizer Studio</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Organizer Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Monitor real-time ticket sales, gross revenue, and entrance turnstile check-ins.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/organizer/scanner">
            <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 gap-2 font-semibold">
              <QrCode className="h-4 w-4" />
              QR Check-in Scanner
            </Button>
          </Link>
          <Link href="/organizer/events/new">
            <Button variant="gradient" className="gap-2 font-semibold shadow-md">
              <PlusCircle className="h-4 w-4" />
              Create New Event
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Revenue</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(stats.totalRevenue)}
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 inline-block">
            Verified Razorpay settlements
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Tickets Sold</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Ticket className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {stats.totalTicketsSold}
          </p>
          <span className="text-[11px] text-slate-500 mt-1 inline-block">Across all published tiers</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Events</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {stats.publishedEvents}
          </p>
          <span className="text-[11px] text-slate-500 mt-1 inline-block">
            {stats.totalEvents} total in catalog
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Attendees Registered</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {stats.attendeeCount}
          </p>
          <span className="text-[11px] text-slate-500 mt-1 inline-block">Digital passes generated</span>
        </div>
      </div>

      {/* Events Roster */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">My Managed Events</h3>
          <Link href="/organizer/events/new">
            <Button size="sm" variant="outline" className="text-xs">
              + New Event
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="py-3 px-4">Event Title</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Venue / Format</th>
                <th className="py-3 px-4">Capacity</th>
                <th className="py-3 px-4">Price Range</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myEvents.map((ev) => (
                <tr key={ev.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 max-w-xs truncate">
                    {ev.title}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {formatDate(ev.startDateTime)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {ev.format === "ONLINE" ? "Virtual Stream" : ev.venue?.city || "In-Person"}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {ev.capacity} attendees
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {ev.minPrice === 0 ? "Free" : formatCurrency(ev.minPrice)} – {formatCurrency(ev.maxPrice)}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={ev.status === "PUBLISHED" ? "success" : "outline"}>
                      {ev.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link href={`/events/${ev.slug || ev.id}`} target="_blank">
                      <Button size="sm" variant="ghost" className="h-7 text-xs text-indigo-600 gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        Live Page
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

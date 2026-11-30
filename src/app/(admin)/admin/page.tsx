import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ShieldAlert,
  Users,
  Calendar,
  CreditCard,
  CheckCircle,
  XCircle,
  Eye,
  Star,
  Activity,
  AlertTriangle,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { dbService } from "@/lib/db/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    redirect("/login");
  }

  const stats = await dbService.getAdminStats();
  const allEvents = await dbService.getEvents({ status: undefined });

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <Badge variant="destructive" className="mb-1.5">System Administration</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Platform Operations & Moderation
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            System-wide user control, event approval pipeline, and transaction compliance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="success" className="px-3 py-1">
            System Status: Healthy & Online
          </Badge>
        </div>
      </div>

      {/* Admin KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Users</span>
            <Users className="h-5 w-5 text-indigo-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{stats.totalUsers}</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">
            {stats.totalOrganizers} registered organizers
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Platform GMV</span>
            <CreditCard className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(stats.totalPlatformRevenue)}
          </p>
          <span className="text-xs text-emerald-600 mt-1 inline-block">Gross processed volume</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Catalog Events</span>
            <Calendar className="h-5 w-5 text-purple-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{stats.totalEvents}</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">
            {stats.publishedEvents} active & published
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Tickets Issued</span>
            <Activity className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{stats.totalTicketsSold}</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Across all registrations</span>
        </div>
      </div>

      {/* Event Moderation & Review Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Event Catalog Moderation</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="py-3 px-4">Event</th>
                <th className="py-3 px-4">Organizer</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allEvents.map((ev) => (
                <tr key={ev.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 max-w-xs truncate">
                    {ev.title}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {ev.organizer.organizationName || ev.organizer.name}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant="outline">{ev.categoryName || "Tech"}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {formatDate(ev.startDateTime)}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        ev.status === "PUBLISHED"
                          ? "success"
                          : ev.status === "DRAFT"
                          ? "outline"
                          : "destructive"
                      }
                    >
                      {ev.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <Link href={`/events/${ev.slug || ev.id}`} target="_blank">
                      <Button size="sm" variant="ghost" className="h-7 text-xs text-indigo-600 gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        Inspect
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

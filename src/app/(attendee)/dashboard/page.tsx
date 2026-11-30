import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Ticket,
  Calendar,
  CreditCard,
  QrCode,
  Download,
  CheckCircle,
  ExternalLink,
  MapPin,
  Clock,
  Sparkles,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { dbService } from "@/lib/db/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DigitalTicketCard from "@/components/tickets/DigitalTicketCard";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";

export default async function AttendeeDashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const bookings = await dbService.getBookingsByUser(user.id);
  const allTickets = bookings.flatMap((b) => b.tickets);
  const activeTickets = allTickets.filter((t) => t.status === "ACTIVE");
  const usedTickets = allTickets.filter((t) => t.status === "USED");

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 space-y-10">
      {/* Header Profile Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <Badge variant="indigo" className="mb-1.5">Attendee Portal</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage your booked experiences, download QR passes, and check event schedules.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/events">
            <Button variant="gradient" className="gap-2 shadow-sm font-semibold">
              <Sparkles className="h-4 w-4" />
              Discover Events
            </Button>
          </Link>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Ticket className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase">Active QR Tickets</span>
            <p className="text-2xl font-extrabold text-slate-900">{activeTickets.length}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase">Attended Events</span>
            <p className="text-2xl font-extrabold text-slate-900">{usedTickets.length}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
            <CreditCard className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase">Total Bookings</span>
            <p className="text-2xl font-extrabold text-slate-900">{bookings.length}</p>
          </div>
        </div>
      </div>

      {/* Active Digital Tickets Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <QrCode className="h-5 w-5 text-indigo-600" />
            My Active Digital Tickets ({activeTickets.length})
          </h2>
        </div>

        {activeTickets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTickets.map((ticket) => (
              <DigitalTicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
            <Ticket className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No active tickets yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Ready to explore live summits and festivals? Discover upcoming events and secure your pass.
            </p>
            <Link href="/events">
              <Button variant="outline" size="sm" className="mt-2 text-indigo-600 border-indigo-200">
                Browse Events
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Booking History Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Booking & Payment History</h3>
        {bookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase font-semibold">
                <tr>
                  <th className="py-3 px-4">Booking Ref</th>
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Tickets</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-600">
                      #{b.bookingReference}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 max-w-xs truncate">
                      {b.eventTitle}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {formatDate(b.startDateTime)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 font-medium">
                      {b.tickets.length} pass(es)
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {formatCurrency(b.totalAmount)}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge
                        variant={b.status === "CONFIRMED" ? "success" : "outline"}
                      >
                        {b.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-slate-500 py-4">No past bookings found.</p>
        )}
      </div>
    </div>
  );
}

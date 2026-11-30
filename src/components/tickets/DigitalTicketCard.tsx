"use client";

import React, { useRef } from "react";
import { TicketItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Printer, CheckCircle, AlertTriangle, Calendar, MapPin, Sparkles } from "lucide-react";
import { formatDate, formatTime } from "@/lib/utils";

export default function DigitalTicketCard({ ticket }: { ticket: TicketItem }) {
  const ticketRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const isUsed = ticket.status === "USED";
  const isCancelled = ticket.status === "CANCELLED";

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Boarding Pass Style Ticket Card */}
      <div
        ref={ticketRef}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
      >
        {/* Header Header Brand Accent */}
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase opacity-90 mb-2">
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              EventHub Official Pass
            </span>
            <Badge
              variant={
                ticket.status === "ACTIVE"
                  ? "success"
                  : ticket.status === "USED"
                  ? "outline"
                  : "destructive"
              }
              className="bg-white/20 text-white border-white/30 backdrop-blur-md"
            >
              {ticket.status}
            </Badge>
          </div>

          <h3 className="text-xl font-extrabold tracking-tight leading-snug line-clamp-2">
            {ticket.eventTitle}
          </h3>

          <div className="mt-3 flex items-center gap-2 text-xs opacity-90">
            <Calendar className="h-3.5 w-3.5" />
            <span>{formatDate(ticket.eventDate)} • {formatTime(ticket.eventDate)}</span>
          </div>
        </div>

        {/* Perforated Divider */}
        <div className="relative flex items-center bg-slate-50 py-2">
          <div className="absolute -left-3 h-6 w-6 rounded-full bg-slate-100 border-r border-slate-200" />
          <div className="w-full border-t-2 border-dashed border-slate-300 mx-5" />
          <div className="absolute -right-3 h-6 w-6 rounded-full bg-slate-100 border-l border-slate-200" />
        </div>

        {/* Body & QR Code */}
        <div className="p-6 pt-2 bg-white flex flex-col items-center">
          {/* QR Code Container */}
          <div className="relative my-3 rounded-2xl border-2 border-indigo-100 bg-white p-3 shadow-inner">
            <img
              src={ticket.qrCodeData}
              alt="Digital Verification Ticket QR"
              className="h-44 w-44 object-contain rounded-lg"
            />
            {isUsed && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/90 backdrop-blur-sm">
                <CheckCircle className="h-12 w-12 text-emerald-600 mb-1" />
                <span className="text-xs font-bold text-slate-800 uppercase tracking-widest">
                  ALREADY SCANNED
                </span>
                <span className="text-[10px] text-slate-500">
                  {ticket.checkedInAt ? new Date(ticket.checkedInAt).toLocaleTimeString() : "Used"}
                </span>
              </div>
            )}
            {isCancelled && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/90 backdrop-blur-sm">
                <AlertTriangle className="h-12 w-12 text-rose-600 mb-1" />
                <span className="text-xs font-bold text-rose-700 uppercase tracking-widest">
                  CANCELLED
                </span>
              </div>
            )}
          </div>

          <p className="text-[11px] font-mono tracking-wider font-semibold text-slate-500 mb-5">
            {ticket.ticketNumber}
          </p>

          {/* Ticket Metadata Grid */}
          <div className="w-full grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 text-left border border-slate-100 text-xs">
            <div>
              <span className="text-[10px] uppercase font-semibold text-slate-400">Attendee</span>
              <p className="font-bold text-slate-900 truncate">{ticket.attendeeName}</p>
              <p className="text-[11px] text-slate-500 truncate">{ticket.attendeeEmail}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-semibold text-slate-400">Tier / Type</span>
              <p className="font-bold text-indigo-700 truncate">{ticket.ticketName}</p>
              <Badge variant="outline" className="text-[10px] py-0 px-1 mt-0.5">
                {ticket.ticketTier}
              </Badge>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] uppercase font-semibold text-slate-400">Venue Location</span>
              <p className="font-medium text-slate-700 flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                {ticket.venueName || "Live Virtual Stream"}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 bg-slate-50 px-6 py-3 text-center text-[10px] text-slate-400">
          Scan this QR code at the entrance turnstile or registration desk.
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 w-full max-w-md">
        <Button
          onClick={handlePrint}
          variant="outline"
          className="flex-1 gap-2 border-slate-300 text-slate-700 hover:bg-slate-100"
        >
          <Printer className="h-4 w-4" />
          Print Ticket
        </Button>
        <Button
          onClick={handlePrint}
          variant="gradient"
          className="flex-1 gap-2 shadow-md"
        >
          <Download className="h-4 w-4" />
          Save / PDF
        </Button>
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowLeft, QrCode } from "lucide-react";
import QrScannerComponent from "@/components/tickets/QrScannerComponent";
import { Badge } from "@/components/ui/badge";

export default function OrganizerScannerPage() {
  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 space-y-6 max-w-5xl">
      <Link
        href="/organizer"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Organizer Studio
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <Badge variant="indigo" className="mb-1">Entrance Turnstile Control</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Real-Time QR Ticket Scanner
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Scan attendee passes using your device camera or turnstile barcode scanner. Prevents duplicate check-ins in real-time.
          </p>
        </div>
      </div>

      <QrScannerComponent />
    </div>
  );
}

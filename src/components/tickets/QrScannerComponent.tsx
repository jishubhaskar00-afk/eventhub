"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Camera,
  QrCode,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  Search,
  Check,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function QrScannerComponent() {
  const [manualToken, setManualToken] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const scannerRef = useRef<any>(null);
  const audioSuccessRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Setup audio cues
    if (typeof window !== "undefined") {
      audioSuccessRef.current = new Audio(
        "https://cdn.freesound.org/previews/320/320655_5260872-lq.mp3"
      );
    }

    return () => {
      stopScanner();
    };
  }, []);

  const startScanner = async () => {
    setIsScanning(true);
    setScanResult(null);

    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      const scanner = new Html5Qrcode("reader");
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          handleVerify(decodedText);
          stopScanner();
        },
        () => {}
      );
    } catch (err: any) {
      console.warn("Camera scanner initialization error:", err);
      setIsScanning(false);
    }
  };

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch (e) {
        // Ignored
      }
      scannerRef.current = null;
    }
    setIsScanning(false);
  };

  const handleVerify = async (payloadToVerify: string) => {
    if (!payloadToVerify.trim()) return;
    setLoading(true);
    setScanResult(null);

    try {
      const res = await fetch("/api/tickets/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: payloadToVerify }),
      });

      const data = await res.json();

      if (res.ok && data.valid) {
        try {
          audioSuccessRef.current?.play();
        } catch {}
      }

      setScanResult(data);
      if (data.ticket) {
        setHistory((prev) => [
          {
            ticketNumber: data.ticket.ticketNumber,
            attendeeName: data.ticket.attendeeName,
            status: data.valid ? "SUCCESS" : data.code,
            timestamp: new Date().toLocaleTimeString(),
          },
          ...prev.slice(0, 9),
        ]);
      }
    } catch (err: any) {
      setScanResult({
        valid: false,
        code: "NETWORK_ERROR",
        message: err.message || "Failed to validate ticket",
      });
    } finally {
      setLoading(false);
      setManualToken("");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Scanner & Manual Input View */}
      <div className="lg:col-span-7 space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <Camera className="h-5 w-5 text-indigo-600" />
              <h3 className="font-bold text-slate-900">Live Camera Check-in</h3>
            </div>
            {isScanning && (
              <Badge variant="indigo" className="animate-pulse">
                Camera Active
              </Badge>
            )}
          </div>

          {/* Scanner Viewfinder */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900 flex flex-col items-center justify-center text-white">
            <div id="reader" className="w-full h-full" />

            {!isScanning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4 bg-slate-950/90">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                  <QrCode className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">Turnstile QR Scanner</h4>
                  <p className="text-xs text-slate-400 max-w-xs">
                    Point camera at the attendee's digital ticket QR code for automatic verification.
                  </p>
                </div>
                <Button
                  onClick={startScanner}
                  variant="gradient"
                  className="gap-2 font-semibold shadow-md"
                >
                  <Camera className="h-4 w-4" />
                  Activate Camera Scanner
                </Button>
              </div>
            )}

            {isScanning && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
                <Button
                  onClick={stopScanner}
                  variant="destructive"
                  size="sm"
                  className="rounded-full shadow-lg"
                >
                  Stop Camera
                </Button>
              </div>
            )}
          </div>

          {/* Manual Input Fallback */}
          <div className="mt-5 border-t border-slate-100 pt-4">
            <label className="text-xs font-semibold uppercase text-slate-500 mb-2 block">
              Manual Ticket Number or Token Entry
            </label>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleVerify(manualToken);
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  value={manualToken}
                  onChange={(e) => setManualToken(e.target.value)}
                  placeholder="e.g. EH-EVT-XXXX or paste token..."
                  className="pl-10 h-11 bg-slate-50 border-slate-200"
                />
              </div>
              <Button
                type="submit"
                disabled={loading || !manualToken.trim()}
                variant="gradient"
                className="h-11 px-5"
              >
                Validate
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Validation Result Status & Recents */}
      <div className="lg:col-span-5 space-y-5">
        {/* Verification Status Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-indigo-600" />
            Check-In Result
          </h3>

          {scanResult ? (
            <div
              className={`rounded-2xl p-5 border text-center space-y-3 animate-in fade-in zoom-in-95 ${
                scanResult.valid
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : "bg-rose-50 border-rose-200 text-rose-900"
              }`}
            >
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
                  scanResult.valid ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                }`}
              >
                {scanResult.valid ? (
                  <CheckCircle2 className="h-8 w-8" />
                ) : (
                  <XCircle className="h-8 w-8" />
                )}
              </div>

              <h4 className="text-lg font-bold">
                {scanResult.valid ? "Access Granted!" : "Check-in Denied"}
              </h4>
              <p className="text-sm font-medium">{scanResult.message}</p>

              {scanResult.ticket && (
                <div className="mt-3 rounded-xl bg-white/90 p-4 text-left text-xs space-y-1.5 shadow-sm border border-slate-200/50">
                  <p>
                    <strong className="text-slate-900">Attendee:</strong>{" "}
                    {scanResult.ticket.attendeeName}
                  </p>
                  <p>
                    <strong className="text-slate-900">Email:</strong>{" "}
                    {scanResult.ticket.attendeeEmail}
                  </p>
                  <p>
                    <strong className="text-slate-900">Pass Type:</strong>{" "}
                    {scanResult.ticket.ticketName} ({scanResult.ticket.ticketTier})
                  </p>
                  <p>
                    <strong className="text-slate-900">Ticket #:</strong>{" "}
                    {scanResult.ticket.ticketNumber}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400 space-y-2">
              <QrCode className="h-10 w-10 text-slate-300" />
              <p className="text-sm">Scan a QR ticket or enter a ticket number to view validation.</p>
            </div>
          )}
        </div>

        {/* Recent Scan History */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 mb-3">Recent Turnstile Scans</h4>
          {history.length > 0 ? (
            <div className="divide-y divide-slate-100 text-xs">
              {history.map((h, i) => (
                <div key={i} className="flex items-center justify-between py-2.5">
                  <div>
                    <span className="font-semibold text-slate-900">{h.attendeeName}</span>
                    <p className="text-[11px] text-slate-400">{h.ticketNumber}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={h.status === "SUCCESS" ? "success" : "destructive"}
                      className="text-[10px]"
                    >
                      {h.status}
                    </Badge>
                    <p className="text-[10px] text-slate-400 mt-0.5">{h.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No tickets scanned during this session.</p>
          )}
        </div>
      </div>
    </div>
  );
}

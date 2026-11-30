import React from "react";
import Link from "next/link";
import { Compass, Ticket, QrCode, ShieldCheck, Zap, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HowItWorksPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 space-y-20">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          How EventHub Works
        </h1>
        <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
          Whether you're an eager attendee looking for your next unforgettable experience or an organizer bringing ideas to life, EventHub simplifies the entire journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 font-bold text-lg">
            1
          </div>
          <h3 className="text-xl font-bold text-slate-900">Discover Experiences</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Search summits, indie concerts, conferences, and bootcamps. Filter by city, date, and ticket format.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 font-bold text-lg">
            2
          </div>
          <h3 className="text-xl font-bold text-slate-900">Secure Instant Tickets</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Choose tiers (Free, Regular, VIP). Pay safely via Razorpay with encrypted payment verification.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 font-bold text-lg">
            3
          </div>
          <h3 className="text-xl font-bold text-slate-900">Instant QR Check-in</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Receive cryptographically unique QR passes. Organizers scan them instantly with their phone cameras.
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-indigo-900 p-10 sm:p-14 text-white text-center space-y-5">
        <h2 className="text-3xl font-extrabold">Ready to attend or host your next event?</h2>
        <div className="flex justify-center gap-4">
          <Link href="/events">
            <Button variant="gradient" size="lg">
              Explore Events
            </Button>
          </Link>
          <Link href="/organizer/events/new">
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              Host an Event
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

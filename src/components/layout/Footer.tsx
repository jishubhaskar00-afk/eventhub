import React from "react";
import Link from "next/link";
import { Sparkles, Heart, Twitter, Github, Linkedin, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white shadow-md">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Event<span className="text-indigo-400">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Discover events. Create experiences. Make memories. The modern,
              all-in-one event discovery, digital QR ticketing, and organizer management SaaS platform.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Discover */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/events?category=technology" className="hover:text-white transition">
                  Technology & AI
                </Link>
              </li>
              <li>
                <Link href="/events?category=music" className="hover:text-white transition">
                  Concerts & Music
                </Link>
              </li>
              <li>
                <Link href="/events?category=business" className="hover:text-white transition">
                  Business & Startups
                </Link>
              </li>
              <li>
                <Link href="/events?category=workshops" className="hover:text-white transition">
                  Hands-on Workshops
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition">
                  All Upcoming Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Organizers */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              Organizers
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/organizer/events/new" className="hover:text-white transition">
                  Create an Event
                </Link>
              </li>
              <li>
                <Link href="/organizer" className="hover:text-white transition">
                  Organizer Studio
                </Link>
              </li>
              <li>
                <Link href="/organizer/scanner" className="hover:text-white transition">
                  Mobile QR Scanner
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition">
                  Pricing & Payouts
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              Platform & Legal
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Help Center
                </Link>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Razorpay Verified 256-bit SSL
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 EventHub Technologies Inc. Built with Next.js, Prisma, PostgreSQL & Razorpay.</p>
          <p className="mt-4 sm:mt-0 flex items-center gap-1">
            Engineered with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> for creators and attendees worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}

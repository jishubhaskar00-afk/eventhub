"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  Compass,
  PlusCircle,
  QrCode,
  User,
  LogOut,
  LayoutDashboard,
  ShieldAlert,
  Ticket,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SessionUser } from "@/types";

export default function Navbar() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setDropdownOpen(false);
      router.push("/");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-transform hover:scale-105">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 text-white shadow-md shadow-indigo-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Event<span className="text-indigo-600">Hub</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link
            href="/events"
            className={`transition-colors hover:text-indigo-600 ${
              pathname === "/events" ? "font-semibold text-indigo-600" : ""
            }`}
          >
            Explore Events
          </Link>
          <Link
            href="/categories"
            className={`transition-colors hover:text-indigo-600 ${
              pathname === "/categories" ? "font-semibold text-indigo-600" : ""
            }`}
          >
            Categories
          </Link>
          <Link
            href="/how-it-works"
            className={`transition-colors hover:text-indigo-600 ${
              pathname === "/how-it-works" ? "font-semibold text-indigo-600" : ""
            }`}
          >
            How it Works
          </Link>
        </nav>

        {/* Desktop CTA & Auth */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/organizer/events/new">
            <Button
              variant="outline"
              className="border-indigo-200 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800 gap-1.5"
            >
              <PlusCircle className="h-4 w-4" />
              Create Event
            </Button>
          </Link>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1.5 pr-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[120px] truncate">{user.name}</span>
                <Badge
                  variant={
                    user.role === "ADMIN"
                      ? "destructive"
                      : user.role === "ORGANIZER"
                      ? "indigo"
                      : "secondary"
                  }
                  className="text-[10px] uppercase py-0 px-1.5"
                >
                  {user.role}
                </Badge>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in-50 zoom-in-95">
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="text-xs text-slate-500">Signed in as</p>
                    <p className="truncate text-sm font-semibold text-slate-900">{user.email}</p>
                  </div>

                  <div className="py-1 text-sm text-slate-700">
                    <Link
                      href="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-slate-100"
                    >
                      <Ticket className="h-4 w-4 text-indigo-600" />
                      My Tickets & Bookings
                    </Link>

                    {user.role === "ORGANIZER" || user.role === "ADMIN" ? (
                      <>
                        <Link
                          href="/organizer"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-slate-100"
                        >
                          <LayoutDashboard className="h-4 w-4 text-indigo-600" />
                          Organizer Dashboard
                        </Link>
                        <Link
                          href="/organizer/scanner"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-slate-100"
                        >
                          <QrCode className="h-4 w-4 text-emerald-600" />
                          QR Ticket Scanner
                        </Link>
                      </>
                    ) : null}

                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-slate-100 text-rose-600 font-medium"
                      >
                        <ShieldAlert className="h-4 w-4" />
                        Admin Panel
                      </Link>
                    )}
                  </div>

                  <div className="border-t border-slate-100 pt-1">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" className="text-slate-700 hover:text-indigo-600">
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="gradient" className="shadow-sm">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3">
          <Link
            href="/events"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Explore Events
          </Link>
          <Link
            href="/categories"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Categories
          </Link>
          <Link
            href="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            How it Works
          </Link>
          <Link
            href="/organizer/events/new"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-indigo-600"
          >
            + Create Event
          </Link>

          <div className="border-t border-slate-100 pt-3">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between py-1">
                  <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                  <Badge variant="indigo">{user.role}</Badge>
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm text-slate-600"
                >
                  My Tickets & Bookings
                </Link>
                {(user.role === "ORGANIZER" || user.role === "ADMIN") && (
                  <>
                    <Link
                      href="/organizer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-sm text-slate-600"
                    >
                      Organizer Dashboard
                    </Link>
                    <Link
                      href="/organizer/scanner"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-sm text-emerald-600 font-medium"
                    >
                      QR Ticket Scanner
                    </Link>
                  </>
                )}
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm text-rose-600 font-medium"
                  >
                    Admin Moderation Panel
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-2 text-sm font-medium text-red-600"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Log In
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="gradient" className="w-full">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

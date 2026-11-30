import React from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  QrCode,
  Zap,
  Star,
  Users,
  Compass,
  CheckCircle,
  Ticket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import EventCard from "@/components/events/EventCard";
import { dbService } from "@/lib/db/store";

export default async function HomePage() {
  const events = await dbService.getEvents();
  const categories = await dbService.getCategories();
  const featuredEvents = events.filter((e) => e.isFeatured);
  const trendingEvents = events.slice(0, 3);
  const upcomingEvents = events.slice(3, 7);

  return (
    <div className="flex flex-col space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 pt-20 pb-28 text-white">
        {/* Ambient Glowing Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[650px] rounded-full bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-sky-500/10 blur-[130px] pointer-events-none" />

        <div className="container relative mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-4xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              The Next-Generation Event Platform
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Discover Events. <br />
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                Create Experiences.
              </span> <br />
              Make Memories.
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              Find inspiring conferences, music concerts, tech summits, and cultural festivals.
              Secure digital QR tickets instantly with seamless Razorpay checkout.
            </p>

            {/* Interactive Search Bar Box */}
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-white/10 sm:p-3">
              <form
                action="/events"
                method="GET"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 text-slate-900"
              >
                {/* Keyword Search */}
                <div className="relative sm:col-span-5 flex items-center">
                  <Search className="absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    name="search"
                    placeholder="Search events, artists, summits..."
                    className="h-12 w-full rounded-xl bg-slate-50 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                {/* Location Selector */}
                <div className="relative sm:col-span-4 flex items-center">
                  <MapPin className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                  <select
                    name="city"
                    className="h-12 w-full rounded-xl bg-slate-50 pl-10 pr-4 text-sm text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  >
                    <option value="all">Any Location</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="New Delhi">New Delhi</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                  </select>
                </div>

                {/* Explore Button */}
                <div className="sm:col-span-3">
                  <Button
                    type="submit"
                    variant="gradient"
                    className="h-12 w-full font-semibold rounded-xl gap-2 shadow-md"
                  >
                    <Compass className="h-4 w-4" />
                    Explore
                  </Button>
                </div>
              </form>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-indigo-400" />
                Verified Organizers
              </span>
              <span className="flex items-center gap-1.5">
                <QrCode className="h-4 w-4 text-emerald-400" />
                Tamper-proof QR Passes
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-amber-400" />
                Instant Ticket Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BROWSE CATEGORIES */}
      <section className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Browse by Category
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Explore hand-picked gatherings across every passion and domain.
            </p>
          </div>
          <Link
            href="/categories"
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            All Categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
          {categories.slice(0, 10).map((cat) => (
            <Link
              key={cat.id}
              href={`/events?category=${cat.slug || cat.id}`}
              className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 mb-3 shadow-inner">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {cat.name}
              </h3>
              <p className="mt-1 line-clamp-1 text-[11px] text-slate-400">
                {cat.description || "Discover experiences"}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED EVENTS */}
      <section className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <Badge variant="indigo" className="mb-2">Editor's Choice</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Events
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Top-rated gatherings you simply cannot miss.
            </p>
          </div>
          <Link
            href="/events"
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Explore All ({events.length}) <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      </section>

      {/* 4. HOW EVENTHUB WORKS */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-14 space-y-3">
            <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-300 border-none">
              Simple & Seamless
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              How EventHub Works
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              From discovering unforgettable memories to effortless door entry in three easy steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-slate-800 bg-slate-800/50 p-8 space-y-4 hover:border-indigo-500/50 transition">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400 font-extrabold text-xl border border-indigo-500/30">
                01
              </div>
              <h3 className="text-xl font-bold">Discover Events</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Filter by categories, verified venues, dates, and pricing. Explore authentic organizer reviews and detailed speaker agendas.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-800/50 p-8 space-y-4 hover:border-indigo-500/50 transition">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400 font-extrabold text-xl border border-indigo-500/30">
                02
              </div>
              <h3 className="text-xl font-bold">Book Instantly</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Select your preferred ticket tier (Free, Regular, VIP). Complete payment safely via Razorpay with instant receipt delivery.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-800/50 p-8 space-y-4 hover:border-indigo-500/50 transition">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400 font-extrabold text-xl border border-indigo-500/30">
                03
              </div>
              <h3 className="text-xl font-bold">Scan & Enjoy</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Receive tamper-proof QR tickets on your phone or printable PDF. Walk right in with turnstile barcode verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRENDING & UPCOMING EVENTS */}
      <section className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Upcoming Experiences
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Events happening in the next few weeks near you.
            </p>
          </div>
          <Link
            href="/events"
            className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View Schedule <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingEvents.map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      </section>

      {/* 6. ORGANIZER CTA SECTION */}
      <section className="container mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-700 p-8 sm:p-14 text-white shadow-2xl">
          <div className="relative z-10 max-w-2xl space-y-5">
            <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-md">
              For Creators & Event Managers
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Have an event? <br />
              Bring it to life with EventHub.
            </h2>
            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              Create professional event landing pages, configure multi-tier ticketing,
              track live revenue analytics, and scan attendee tickets with your phone camera.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/organizer/events/new">
                <Button
                  size="lg"
                  className="bg-white text-indigo-700 hover:bg-slate-100 font-bold shadow-lg"
                >
                  Create Your Event Now
                </Button>
              </Link>
              <Link href="/organizer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  Explore Organizer Studio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <Badge variant="outline">Testimonials</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Loved by Organizers & Attendees
          </h2>
          <p className="text-sm text-slate-500">
            See how teams power their premier summits and community gigs with EventHub.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed italic">
              "EventHub's in-browser camera scanner eliminated our 45-minute check-in queue at the BIEC.
              Attendees flashed their QR tickets and walked right through."
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-700">
                P
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Pooja Venkatesh</h4>
                <p className="text-xs text-slate-400">Head of Operations, TechPulse Global</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed italic">
              "The Razorpay integration and instant ticket email generation worked flawlessly.
              We sold out all 800 VIP and General tickets for Mumbai Indie Fest in under 48 hours."
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-700">
                A
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Arjun Nair</h4>
                <p className="text-xs text-slate-400">Founder, SoundWave Media</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed italic">
              "Booking tickets took literally 30 seconds. The printable boarding-pass style QR ticket looks
              incredibly sleek and professional on Apple Wallet and PDF."
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-700">
                K
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Kavita Sengupta</h4>
                <p className="text-xs text-slate-400">Software Engineer & Event Attendee</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  Plus,
  Trash2,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Video,
  Ticket,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const CATEGORIES = [
  { id: "cat-tech", name: "Technology" },
  { id: "cat-music", name: "Music & Concerts" },
  { id: "cat-biz", name: "Business & Startups" },
  { id: "cat-edu", name: "Education & Science" },
  { id: "cat-sports", name: "Sports & Fitness" },
  { id: "cat-ent", name: "Entertainment" },
  { id: "cat-work", name: "Workshops" },
  { id: "cat-conf", name: "Conferences" },
  { id: "cat-cult", name: "Cultural & Arts" },
];

export default function CreateEventPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("cat-tech");
  const [format, setFormat] = useState<"OFFLINE" | "ONLINE">("OFFLINE");
  const [bannerImage, setBannerImage] = useState(
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
  );
  const [onlineUrl, setOnlineUrl] = useState("");
  const [capacity, setCapacity] = useState("500");
  const [startDateTime, setStartDateTime] = useState("2026-12-25T10:00");
  const [endDateTime, setEndDateTime] = useState("2026-12-25T18:00");
  const [venueName, setVenueName] = useState("BIEC Exhibition Center");
  const [venueAddress, setVenueAddress] = useState("Tumkur Road");
  const [venueCity, setVenueCity] = useState("Bangalore");

  // Dynamic Ticket Tiers
  const [ticketTypes, setTicketTypes] = useState([
    {
      name: "Early Bird Pass",
      tier: "EARLY_BIRD",
      price: 499,
      totalQuantity: 100,
      minPerOrder: 1,
      maxPerOrder: 4,
      description: "Limited discount tickets for early supporters.",
    },
    {
      name: "Standard Admission",
      tier: "REGULAR",
      price: 999,
      totalQuantity: 300,
      minPerOrder: 1,
      maxPerOrder: 6,
      description: "Full event access and exhibition pass.",
    },
  ]);

  const handleAddTicketType = () => {
    setTicketTypes((prev) => [
      ...prev,
      {
        name: "VIP All-Access Pass",
        tier: "VIP",
        price: 2499,
        totalQuantity: 50,
        minPerOrder: 1,
        maxPerOrder: 2,
        description: "Reserved front row, lunch, and lounge access.",
      },
    ]);
  };

  const handleRemoveTicketType = (index: number) => {
    if (ticketTypes.length <= 1) return;
    setTicketTypes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleTicketFieldChange = (index: number, field: string, val: any) => {
    setTicketTypes((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: val };
      return updated;
    });
  };

  const handleSubmit = async (isDraft: boolean) => {
    setLoading(true);
    setError(null);

    try {
      const payload = {
        title,
        description,
        categoryId,
        format,
        bannerImage: bannerImage.trim() ? bannerImage : undefined,
        onlineUrl: format === "ONLINE" && onlineUrl ? onlineUrl : undefined,
        capacity: parseInt(capacity),
        startDateTime: new Date(startDateTime).toISOString(),
        endDateTime: new Date(endDateTime).toISOString(),
        venueName: format === "OFFLINE" ? venueName : undefined,
        venueAddress: format === "OFFLINE" ? venueAddress : undefined,
        venueCity: format === "OFFLINE" ? venueCity : undefined,
        ticketTypes,
        isDraft,
      };

      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create event");
      }

      router.push(`/events/${data.event.slug || data.event.id}`);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 max-w-4xl space-y-8">
      {/* Return button */}
      <Link
        href="/organizer"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Organizer Dashboard
      </Link>

      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Create New Event
        </h1>
        <p className="text-sm text-slate-500">
          Set up your event landing page, configure ticket tiers, and publish to attendees worldwide.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-4 text-xs text-rose-700 border border-rose-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Event Details Form */}
      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
          1. General Information
        </h3>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Event Title</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. NextGen AI & Developer Summit 2026"
            className="h-11"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Format</label>
            <div className="grid grid-cols-2 gap-2 h-11">
              <button
                type="button"
                onClick={() => setFormat("OFFLINE")}
                className={`rounded-lg border text-xs font-semibold transition ${
                  format === "OFFLINE"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                In-Person Venue
              </button>
              <button
                type="button"
                onClick={() => setFormat("ONLINE")}
                className={`rounded-lg border text-xs font-semibold transition ${
                  format === "ONLINE"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                Virtual Stream
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Banner Image URL</label>
          <Input
            value={bannerImage}
            onChange={(e) => setBannerImage(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="h-11"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide a comprehensive event overview, highlights, keynote speakers, and prerequisites..."
            rows={5}
            className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            required
          />
        </div>

        {/* Date & Location */}
        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 pt-4">
          2. Schedule & Venue
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Start Date & Time</label>
            <Input
              type="datetime-local"
              value={startDateTime}
              onChange={(e) => setStartDateTime(e.target.value)}
              className="h-11"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">End Date & Time</label>
            <Input
              type="datetime-local"
              value={endDateTime}
              onChange={(e) => setEndDateTime(e.target.value)}
              className="h-11"
              required
            />
          </div>
        </div>

        {format === "OFFLINE" ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5 sm:col-span-1">
              <label className="text-xs font-semibold text-slate-700">Venue Name</label>
              <Input
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                placeholder="e.g. Pragati Maidan"
                className="h-11"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-1">
              <label className="text-xs font-semibold text-slate-700">Address</label>
              <Input
                value={venueAddress}
                onChange={(e) => setVenueAddress(e.target.value)}
                placeholder="Full street address"
                className="h-11"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-1">
              <label className="text-xs font-semibold text-slate-700">City</label>
              <Input
                value={venueCity}
                onChange={(e) => setVenueCity(e.target.value)}
                placeholder="e.g. New Delhi"
                className="h-11"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Virtual Stream URL</label>
            <Input
              value={onlineUrl}
              onChange={(e) => setOnlineUrl(e.target.value)}
              placeholder="https://zoom.us/j/... or YouTube Live URL"
              className="h-11"
            />
          </div>
        )}

        {/* 3. Ticket Configuration */}
        <div className="border-b border-slate-100 pb-3 pt-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">3. Ticket Tiers & Pricing</h3>
          <Button
            type="button"
            onClick={handleAddTicketType}
            size="sm"
            variant="outline"
            className="text-xs gap-1 border-indigo-200 text-indigo-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Ticket Tier
          </Button>
        </div>

        <div className="space-y-4">
          {ticketTypes.map((ticket, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-700">Tier #{index + 1}</span>
                {ticketTypes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveTicketType(index)}
                    className="text-slate-400 hover:text-rose-600 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Ticket Name</label>
                  <Input
                    value={ticket.name}
                    onChange={(e) => handleTicketFieldChange(index, "name", e.target.value)}
                    placeholder="e.g. VIP All-Access"
                    className="h-9 text-xs bg-white"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Price (INR)</label>
                  <Input
                    type="number"
                    value={ticket.price}
                    onChange={(e) => handleTicketFieldChange(index, "price", e.target.value)}
                    placeholder="0 for Free"
                    className="h-9 text-xs bg-white"
                    min="0"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Total Quantity</label>
                  <Input
                    type="number"
                    value={ticket.totalQuantity}
                    onChange={(e) => handleTicketFieldChange(index, "totalQuantity", e.target.value)}
                    placeholder="e.g. 100"
                    className="h-9 text-xs bg-white"
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600">Tier Description</label>
                <Input
                  value={ticket.description}
                  onChange={(e) => handleTicketFieldChange(index, "description", e.target.value)}
                  placeholder="What perks or access are included in this ticket?"
                  className="h-9 text-xs bg-white"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 border-t border-slate-100 pt-6 flex items-center justify-end gap-3">
          <Button
            type="button"
            onClick={() => handleSubmit(true)}
            variant="outline"
            disabled={loading}
            className="h-11 px-6 font-semibold"
          >
            Save as Draft
          </Button>
          <Button
            type="button"
            onClick={() => handleSubmit(false)}
            variant="gradient"
            disabled={loading}
            className="h-11 px-8 font-semibold shadow-md"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Publishing...
              </>
            ) : (
              "Publish Event"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

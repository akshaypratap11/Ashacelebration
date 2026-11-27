"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Can } from "@/components/admin/Can";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Lock,
  Plus,
  Filter,
  Loader2,
  AlertCircle,
  Trash2,
} from "lucide-react";

interface ConfirmedBooking {
  id: string;
  ref: string;
  kind: "marriage_lawn" | "party_lawn" | "hotel";
  name: string;
  event_date: string | null;
  slot: string | null;
  check_in: string | null;
  check_out: string | null;
  status: string;
}

interface BlockedDate {
  id: string;
  kind: "marriage_lawn" | "party_lawn" | "hotel";
  date: string;
  reason: string | null;
  created_at: string;
}

export default function AdminCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [venueFilter, setVenueFilter] = useState<string>("all");
  const [bookings, setBookings] = useState<ConfirmedBooking[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [loading, setLoading] = useState(true);

  // Block Date Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [blockKind, setBlockKind] = useState<"marriage_lawn" | "party_lawn" | "hotel">("marriage_lawn");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [blockReason, setBlockReason] = useState("");
  const [submittingBlock, setSubmittingBlock] = useState(false);
  const [blockError, setBlockError] = useState("");

  const supabase = createClient();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const fetchCalendarData = async () => {
    setLoading(true);
    try {
      // 1. Fetch confirmed bookings
      const { data: bData } = await supabase
        .from("booking_requests")
        .select("id, ref, kind, name, event_date, slot, check_in, check_out, status")
        .in("status", ["confirmed", "visit_scheduled"]);

      if (bData) setBookings(bData as ConfirmedBooking[]);

      // 2. Fetch blocked dates
      const { data: blData } = await supabase
        .from("blocked_dates")
        .select("id, kind, date, reason, created_at");

      if (blData) setBlockedDates(blData as BlockedDate[]);
    } catch (err) {
      console.error("Calendar fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalendarData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Calendar Day Grid Computation
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanksArray = Array.from({ length: firstDayIndex }, (_, i) => i);

  // Block date submission
  const handleBlockDates = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) return;

    setSubmittingBlock(true);
    setBlockError("");

    try {
      // Generate array of dates between start and end
      const datesToInsert: string[] = [];
      const cur = new Date(startDate);
      const end = endDate ? new Date(endDate) : new Date(startDate);

      while (cur <= end) {
        datesToInsert.push(cur.toISOString().slice(0, 10));
        cur.setDate(cur.getDate() + 1);
      }

      const rows = datesToInsert.map((d) => ({
        kind: blockKind,
        date: d,
        reason: blockReason.trim() || "Maintenance / Reserved",
      }));

      const { error } = await supabase.from("blocked_dates").upsert(rows, { onConflict: "kind,date" });

      if (error) {
        setBlockError(error.message);
      } else {
        setModalOpen(false);
        setStartDate("");
        setEndDate("");
        setBlockReason("");
        await fetchCalendarData();
      }
    } catch (err: any) {
      setBlockError(err.message || "Failed to block dates.");
    } finally {
      setSubmittingBlock(false);
    }
  };

  // Unblock a single date
  const handleUnblock = async (blockedId: string) => {
    if (!confirm("Remove this blackout block from the calendar?")) return;
    try {
      await supabase.from("blocked_dates").delete().eq("id", blockedId);
      await fetchCalendarData();
    } catch (err) {
      console.error("Unblock error:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
            Availability Calendar
          </h2>
          <p className="text-xs text-ink/70 mt-1">
            Confirmed events, scheduled customer visits, and blackout maintenance dates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Venue filter */}
          <select
            value={venueFilter}
            onChange={(e) => setVenueFilter(e.target.value)}
            className="rounded-xl border border-black/15 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#3e0c16]"
          >
            <option value="all">All Venues</option>
            <option value="marriage_lawn">Marriage Lawn</option>
            <option value="party_lawn">Party Lawn</option>
            <option value="hotel">Hotel Rooms</option>
          </select>

          {/* Block Dates (Owner/Manager only) */}
          <Can role="manager">
            <button
              onClick={() => setModalOpen(true)}
              className="rounded-xl bg-[#3e0c16] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5B1220] flex items-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Block Dates</span>
            </button>
          </Can>
        </div>
      </div>

      {/* Calendar Controls & Month Title */}
      <div className="rounded-2xl border border-black/10 bg-white p-5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevMonth}
              className="grid h-9 w-9 place-items-center rounded-xl border border-black/10 hover:bg-black/5 text-ink transition"
              aria-label="Previous Month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="grid h-9 w-9 place-items-center rounded-xl border border-black/10 hover:bg-black/5 text-ink transition"
              aria-label="Next Month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="rounded-xl border border-black/10 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-black/5"
            >
              Today
            </button>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
            {monthNames[month]} {year}
          </h3>

          {/* Legend */}
          <div className="hidden md:flex items-center gap-4 text-[11px] font-semibold text-ink/75">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span>Confirmed Booking</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
              <span>Visit Scheduled</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span>Blocked Date</span>
            </div>
          </div>
        </div>

        {/* 7-Day Header */}
        <div className="grid grid-cols-7 gap-px border-b border-black/10 pb-2 text-center text-xs font-semibold uppercase tracking-wider text-ink/60">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2 pt-2">
          {/* Preceding Blanks */}
          {blanksArray.map((_, i) => (
            <div key={`blank-${i}`} className="min-h-[90px] sm:min-h-[110px] rounded-xl bg-black/5 opacity-30" />
          ))}

          {/* Actual Month Days */}
          {daysArray.map((day) => {
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const isToday = new Date().toISOString().slice(0, 10) === dateStr;

            // Find matching bookings
            const dayBookings = bookings.filter((b) => {
              if (venueFilter !== "all" && b.kind !== venueFilter) return false;
              if (b.kind === "hotel") {
                return b.check_in && b.check_out && dateStr >= b.check_in && dateStr < b.check_out;
              }
              return b.event_date === dateStr;
            });

            // Find matching blocked dates
            const dayBlocked = blockedDates.filter((bl) => {
              if (venueFilter !== "all" && bl.kind !== venueFilter) return false;
              return bl.date === dateStr;
            });

            return (
              <div
                key={day}
                className={`min-h-[90px] sm:min-h-[110px] rounded-xl border p-2 flex flex-col justify-between transition ${
                  isToday
                    ? "border-[#3e0c16] bg-[#3e0c16]/5 ring-1 ring-[#3e0c16]"
                    : "border-black/10 bg-white hover:border-black/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`h-6 w-6 grid place-items-center rounded-full text-xs font-semibold ${
                      isToday ? "bg-[#3e0c16] text-white" : "text-ink/80"
                    }`}
                  >
                    {day}
                  </span>
                </div>

                {/* Day events badges */}
                <div className="space-y-1 mt-1 overflow-y-auto max-h-16">
                  {/* Confirmed bookings */}
                  {dayBookings.map((b) => {
                    const isVisit = b.status === "visit_scheduled";
                    return (
                      <Link
                        key={b.id}
                        href={`/admin/requests/${b.id}`}
                        className={`block truncate rounded-md px-1.5 py-0.5 text-[10px] font-semibold transition ${
                          isVisit
                            ? "bg-purple-100 text-purple-900 hover:bg-purple-200"
                            : "bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                        }`}
                        title={`${b.ref} - ${b.name} (${b.kind})`}
                      >
                        {b.ref}: {b.name}
                      </Link>
                    );
                  })}

                  {/* Blocked dates */}
                  {dayBlocked.map((bl) => (
                    <div
                      key={bl.id}
                      className="group flex items-center justify-between rounded-md bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-900"
                    >
                      <span className="truncate" title={bl.reason || "Blocked"}>
                        🔒 {bl.kind.slice(0, 4)}: {bl.reason || "Blocked"}
                      </span>
                      <Can role="manager">
                        <button
                          onClick={() => handleUnblock(bl.id)}
                          className="opacity-0 group-hover:opacity-100 hover:text-red-700 ml-1"
                          title="Unblock date"
                        >
                          ✕
                        </button>
                      </Can>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BLOCK DATES MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Block Dates (Blackout Period)
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-ink/60 hover:text-ink text-sm">
                ✕
              </button>
            </div>

            {blockError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{blockError}</span>
              </div>
            )}

            <form onSubmit={handleBlockDates} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  Venue Space
                </label>
                <select
                  value={blockKind}
                  onChange={(e) => setBlockKind(e.target.value as any)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                >
                  <option value="marriage_lawn">Marriage Lawn</option>
                  <option value="party_lawn">Party Lawn</option>
                  <option value="hotel">Hotel Rooms</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                    End Date (Optional)
                  </label>
                  <input
                    type="date"
                    min={startDate}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  Reason for Block
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lawn deep aeration & lawn maintenance"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-black/15 px-4 py-2 font-medium text-ink hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingBlock}
                  className="rounded-xl bg-[#3e0c16] px-5 py-2 font-semibold text-white hover:bg-[#5B1220] flex items-center gap-1.5 disabled:opacity-50"
                >
                  {submittingBlock ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Lock className="h-3.5 w-3.5" />}
                  <span>Block on Calendar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

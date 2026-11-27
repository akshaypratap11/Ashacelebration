"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { StatusBadge, type RequestStatus } from "@/components/admin/StatusBadge";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  Inbox,
  Search,
  Filter,
  Download,
  Calendar,
  Phone,
  Eye,
  CheckCircle,
  Clock,
  Sparkles,
  RefreshCw,
  Building2,
  Users,
} from "lucide-react";

interface BookingRequest {
  id: string;
  ref: string;
  kind: "marriage_lawn" | "party_lawn" | "hotel";
  name: string;
  phone: string;
  email: string | null;
  status: RequestStatus;
  event_type: string | null;
  event_date: string | null;
  slot: string | null;
  check_in: string | null;
  check_out: string | null;
  guests: number | null;
  rooms_count?: number | null;
  rooms?: number | null;
  advance_paid?: number | null;
  total_deal_amount?: number | null;
  assigned_to: string | null;
  created_at: string;
  profiles?: { full_name: string } | null;
}

function formatDateNice(dateStr: string | null | undefined): string {
  if (!dateStr) return "तारीख तय नहीं";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]) - 1;
      const day = parseInt(parts[2]);
      const d = new Date(year, month, day);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
    return dateStr;
  } catch {
    return dateStr;
  }
}

export default function AdminDashboardPage() {
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [kindFilter, setKindFilter] = useState<string>("all");
  const [quickFilter, setQuickFilter] = useState<"all" | "action" | "visits" | "confirmed">("all");

  const supabase = createClient();

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("booking_requests")
        .select(`
          id,
          ref,
          kind,
          name,
          phone,
          email,
          status,
          event_type,
          event_date,
          slot,
          check_in,
          check_out,
          guests,
          rooms_count,
          advance_paid,
          total_deal_amount,
          assigned_to,
          created_at,
          profiles:assigned_to (full_name)
        `)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setRequests(data as any[]);
      }
    } catch (err) {
      console.error("Error fetching requests:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();

    const channel = supabase
      .channel("admin-booking-requests-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "booking_requests" },
        () => {
          fetchRequests();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filtered requests computation
  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      // Search filter
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        r.ref.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.phone.includes(q);

      if (!matchSearch) return false;

      // Kind filter
      if (kindFilter !== "all" && r.kind !== kindFilter) return false;

      // Status filter
      if (statusFilter !== "all" && r.status !== statusFilter) return false;

      // Quick filter
      if (quickFilter === "action" && !["new", "contacted"].includes(r.status)) return false;
      if (quickFilter === "visits" && r.status !== "visit_scheduled") return false;
      if (quickFilter === "confirmed" && r.status !== "confirmed") return false;

      return true;
    });
  }, [requests, search, statusFilter, kindFilter, quickFilter]);

  // KPI calculations
  const stats = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const newToday = requests.filter(
      (r) => r.created_at && r.created_at.slice(0, 10) === today
    ).length;
    const needsAction = requests.filter((r) => ["new", "contacted"].includes(r.status)).length;
    const upcomingVisits = requests.filter((r) => r.status === "visit_scheduled").length;
    const confirmedCount = requests.filter((r) => r.status === "confirmed").length;

    return { newToday, needsAction, upcomingVisits, confirmedCount };
  }, [requests]);

  // CSV Export
  const exportToCSV = () => {
    const headers = [
      "Ref",
      "Kind",
      "Client Name",
      "Phone",
      "Email",
      "Status",
      "Event/CheckIn Date",
      "Slot/CheckOut",
      "Guests/Rooms",
      "Advance Paid",
      "Total Deal",
      "Created At",
    ];

    const rows = filteredRequests.map((r) => [
      r.ref,
      r.kind,
      `"${r.name.replace(/"/g, '""')}"`,
      r.phone,
      r.email || "",
      r.status,
      r.event_date || r.check_in || "",
      r.slot || r.check_out || "",
      r.guests || r.rooms_count || r.rooms || "",
      r.advance_paid || 0,
      r.total_deal_amount || 0,
      r.created_at,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `asha_bookings_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
            Booking Requests Inbox
          </h2>
          <p className="text-xs text-ink/70 mt-1">
            Real-time inquiries and confirmations across Marriage Lawn, Party Lawn, and Hotel.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchRequests}
            disabled={loading}
            className="rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-black/5 flex items-center gap-1.5 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={exportToCSV}
            disabled={filteredRequests.length === 0}
            className="rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-black/5 flex items-center gap-1.5 transition disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5 text-[#b8893b]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-ink/60 font-semibold uppercase tracking-wider mb-2">
            <span>New Today</span>
            <Sparkles className="h-4 w-4 text-blue-500" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
            {stats.newToday}
          </span>
          <p className="text-[11px] text-ink/60 mt-1">Submitted in last 24h</p>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-ink/60 font-semibold uppercase tracking-wider mb-2">
            <span>Needs Action</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-semibold text-amber-900">
            {stats.needsAction}
          </span>
          <p className="text-[11px] text-ink/60 mt-1">New or pending response</p>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-ink/60 font-semibold uppercase tracking-wider mb-2">
            <span>Visits Scheduled</span>
            <Calendar className="h-4 w-4 text-purple-500" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-semibold text-purple-900">
            {stats.upcomingVisits}
          </span>
          <p className="text-[11px] text-ink/60 mt-1">Site inspections</p>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-ink/60 font-semibold uppercase tracking-wider mb-2">
            <span>Confirmed</span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-semibold text-emerald-900">
            {stats.confirmedCount}
          </span>
          <p className="text-[11px] text-ink/60 mt-1">Locked in calendar</p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="rounded-2xl border border-black/10 bg-white p-4 space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search box */}
          <div className="relative flex-1 w-full">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Ref (AC-...), Client Name, or Mobile Number..."
              className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2 pl-9 text-xs sm:text-sm outline-none transition focus:border-[#3e0c16]"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-ink/40" />
          </div>

          {/* Kind Select */}
          <select
            value={kindFilter}
            onChange={(e) => setKindFilter(e.target.value)}
            className="w-full sm:w-44 rounded-xl border border-black/15 bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#3e0c16]"
          >
            <option value="all">All Venues</option>
            <option value="marriage_lawn">Marriage Lawn</option>
            <option value="party_lawn">Party Lawn</option>
            <option value="hotel">Hotel Rooms</option>
          </select>

          {/* Status Select */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-44 rounded-xl border border-black/15 bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#3e0c16]"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="visit_scheduled">Visit Scheduled</option>
            <option value="quoted">Quoted</option>
            <option value="confirmed">Confirmed</option>
            <option value="declined">Declined</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
            <option value="lapsed">Lapsed</option>
          </select>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-black/5 text-xs font-semibold">
          <span className="text-[11px] text-ink/50 uppercase tracking-wider mr-1">Quick:</span>
          <button
            onClick={() => setQuickFilter("all")}
            className={`rounded-lg px-3 py-1 transition ${
              quickFilter === "all"
                ? "bg-[#3e0c16] text-white"
                : "bg-black/5 text-ink/75 hover:bg-black/10"
            }`}
          >
            All ({requests.length})
          </button>
          <button
            onClick={() => setQuickFilter("action")}
            className={`rounded-lg px-3 py-1 transition ${
              quickFilter === "action"
                ? "bg-[#3e0c16] text-white"
                : "bg-black/5 text-ink/75 hover:bg-black/10"
            }`}
          >
            Needs Action ({stats.needsAction})
          </button>
          <button
            onClick={() => setQuickFilter("visits")}
            className={`rounded-lg px-3 py-1 transition ${
              quickFilter === "visits"
                ? "bg-[#3e0c16] text-white"
                : "bg-black/5 text-ink/75 hover:bg-black/10"
            }`}
          >
            Visits Scheduled ({stats.upcomingVisits})
          </button>
          <button
            onClick={() => setQuickFilter("confirmed")}
            className={`rounded-lg px-3 py-1 transition ${
              quickFilter === "confirmed"
                ? "bg-[#3e0c16] text-white"
                : "bg-black/5 text-ink/75 hover:bg-black/10"
            }`}
          >
            Confirmed Bookings ({stats.confirmedCount})
          </button>
        </div>
      </div>

      {/* Requests Data Table */}
      <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF5EC] border-b border-black/10 text-[11px] uppercase tracking-wider text-ink/70">
              <tr>
                <th className="py-3 px-4 font-semibold">Ref</th>
                <th className="py-3 px-4 font-semibold">Client</th>
                <th className="py-3 px-4 font-semibold">Venue / Space</th>
                <th className="py-3 px-4 font-semibold">Event / Stay Date</th>
                <th className="py-3 px-4 font-semibold">Advance / Deal</th>
                <th className="py-3 px-4 font-semibold">Occupancy</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold">Assigned</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {loading ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-xs text-ink/60">
                    Loading booking requests...
                  </td>
                </tr>
              ) : filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-xs text-ink/60">
                    No requests found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((r) => {
                  const isHotel = r.kind === "hotel";
                  const dateStr = isHotel
                    ? `${r.check_in || "TBD"} → ${r.check_out || "TBD"}`
                    : `${r.event_date || "Flexible"} (${r.slot || "slot TBD"})`;

                  const occupancyStr = isHotel
                    ? `${r.rooms_count || r.rooms || 1} Room(s)`
                    : `${r.guests || "—"} Guests`;

                  return (
                    <tr
                      key={r.id}
                      className="hover:bg-[#FAF5EC]/50 transition h-10 group"
                    >
                      {/* Ref */}
                      <td className="py-3 px-4 font-mono font-bold text-[#3e0c16]">
                        <Link
                          href={`/admin/requests/${r.id}`}
                          className="hover:underline flex items-center gap-1"
                        >
                          <span>{r.ref}</span>
                        </Link>
                      </td>

                      {/* Client */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-ink truncate max-w-[150px]">
                          {r.name}
                        </div>
                        <div className="text-[11px] text-ink/60 flex items-center gap-2 mt-0.5">
                          <a
                            href={`tel:${r.phone}`}
                            className="hover:text-[#3e0c16] flex items-center gap-0.5"
                          >
                            <Phone className="h-3 w-3" />
                            <span>{r.phone}</span>
                          </a>
                          <a
                            href={`https://wa.me/91${r.phone}?text=${encodeURIComponent(
                              `Namaste ${r.name}, Asha Celebration se baat ho rahi hai regarding your booking request (${r.ref}).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#25D366] hover:opacity-80"
                            title="Chat on WhatsApp"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5" size={16} />
                          </a>
                        </div>
                      </td>

                      {/* Venue */}
                      <td className="py-3 px-4 font-medium text-ink/90">
                        <span className="capitalize">
                          {r.kind.replace("_", " ")}
                        </span>
                        {r.event_type && (
                          <span className="block text-[11px] text-ink/60">
                            {r.event_type}
                          </span>
                        )}
                      </td>

                      {/* Event Date */}
                      <td className="py-3 px-4">
                        {isHotel ? (
                          <div>
                            <span className="font-semibold text-ink text-[12px] block">
                              {formatDateNice(r.check_in)}
                            </span>
                            <span className="text-[10px] text-ink/50 block">
                              से {formatDateNice(r.check_out)}
                            </span>
                          </div>
                        ) : r.event_date ? (
                          <div>
                            <span className="font-bold text-[#3e0c16] text-[13px] block">
                              {formatDateNice(r.event_date)}
                            </span>
                            <span className="rounded bg-[#3e0c16]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#3e0c16] uppercase inline-block mt-0.5">
                              {r.slot === "day"
                                ? "☀️ Day (प्रातः)"
                                : r.slot === "night"
                                ? "🌙 Night (सांध्य)"
                                : r.slot === "full_day"
                                ? "⭐ Full Day"
                                : r.slot}
                            </span>
                          </div>
                        ) : (
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5">
                              <Clock className="h-3 w-3" />
                              <span>Flexible (तय नहीं)</span>
                            </span>
                          </div>
                        )}
                      </td>

                      {/* Advance / Deal */}
                      <td className="py-3 px-4">
                        <div className="flex flex-col">
                          {r.advance_paid && Number(r.advance_paid) > 0 ? (
                            <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/60 rounded px-1.5 py-0.5 inline-block w-fit">
                              ₹{Number(r.advance_paid).toLocaleString("en-IN")} Adv
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] text-ink/40">₹0 Adv</span>
                          )}
                          {r.total_deal_amount && Number(r.total_deal_amount) > 0 ? (
                            <span className="text-[10px] text-ink/50 mt-0.5">
                              of ₹{Number(r.total_deal_amount).toLocaleString("en-IN")}
                            </span>
                          ) : null}
                        </div>
                      </td>

                      {/* Occupancy */}
                      <td className="py-3 px-4 text-ink/75">{occupancyStr}</td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <StatusBadge status={r.status} />
                      </td>

                      {/* Assigned */}
                      <td className="py-3 px-4 text-ink/70">
                        {r.profiles?.full_name || (
                          <span className="text-ink/40 italic">Unassigned</span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/admin/requests/${r.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1 text-xs font-semibold text-ink transition hover:border-[#3e0c16] hover:bg-[#3e0c16] hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View</span>
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

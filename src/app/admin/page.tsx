import React from "react";
import { prisma } from "@/lib/prisma";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { formatMoneyPaise, formatISTDate } from "@/lib/ist-date";
import {
  CalendarDays,
  IndianRupee,
  BookmarkCheck,
  Clock,
  ArrowUpRight,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [
    totalBookings,
    confirmedBookings,
    pendingBookings,
    recentBookings,
    payments,
  ] = await Promise.all([
    prisma.venueBooking.count(),
    prisma.venueBooking.count({ where: { status: "CONFIRMED" } }),
    prisma.venueBooking.count({ where: { status: "PENDING" } }),
    prisma.venueBooking.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: { venue: true },
    }),
    prisma.payment.findMany({
      where: { status: "SUCCESS" },
      select: { amountPaise: true },
    }),
  ]);

  const totalRevenuePaise = payments.reduce((acc, p) => acc + p.amountPaise, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="gold" className="mb-1.5">
            Operational Overview
          </Badge>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-900">
            Asha Celebration Admin Dashboard
          </h1>
          <p className="text-xs text-ink-600 mt-0.5">
            Real-time venue availability, transactions, and guest reservations
          </p>
        </div>

        <Link href="/admin/calendar">
          <Button variant="default" size="sm" className="gap-2">
            <CalendarDays className="w-4 h-4 text-gold-300" />
            <span>Open Venue Calendar</span>
          </Button>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Revenue in Paise */}
        <Card className="p-6 bg-white border-[#E9DFCE]">
          <div className="flex items-center justify-between text-ink-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Total Deposits (Paise)
            </span>
            <div className="p-2 rounded bg-gold-50 text-gold-700">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-crimson-700">
            {formatMoneyPaise(totalRevenuePaise)}
          </div>
          <p className="text-[11px] text-forest-700 mt-1">
            Confirmed online & offline tokens
          </p>
        </Card>

        {/* Card 2: Confirmed Weddings */}
        <Card className="p-6 bg-white border-[#E9DFCE]">
          <div className="flex items-center justify-between text-ink-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Confirmed Weddings
            </span>
            <div className="p-2 rounded bg-forest-50 text-forest-700">
              <BookmarkCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-ink-900">
            {confirmedBookings}
          </div>
          <p className="text-[11px] text-ink-500 mt-1">
            Strict 1 wedding/day reserved
          </p>
        </Card>

        {/* Card 3: Pending Inquiries */}
        <Card className="p-6 bg-white border-[#E9DFCE]">
          <div className="flex items-center justify-between text-ink-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Pending Requests
            </span>
            <div className="p-2 rounded bg-gold-50 text-gold-700">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-gold-800">
            {pendingBookings}
          </div>
          <p className="text-[11px] text-ink-500 mt-1">
            Awaiting token advance deposit
          </p>
        </Card>

        {/* Card 4: Total Bookings */}
        <Card className="p-6 bg-white border-[#E9DFCE]">
          <div className="flex items-center justify-between text-ink-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Total Reservations
            </span>
            <div className="p-2 rounded bg-ivory-100 text-ink-700">
              <CalendarDays className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-ink-900">
            {totalBookings}
          </div>
          <p className="text-[11px] text-ink-500 mt-1">
            Across both lawns & hotel
          </p>
        </Card>
      </div>

      {/* Recent Bookings Table */}
      <Card className="bg-white border-[#E9DFCE] overflow-hidden">
        <div className="p-6 border-b border-[#E9DFCE] flex items-center justify-between">
          <div>
            <h2 className="font-heading text-lg font-bold text-ink-900">
              Recent Celebration Bookings
            </h2>
            <p className="text-xs text-ink-500">
              All dates stored in UTC, converted to IST (Indian Standard Time)
            </p>
          </div>
          <Link
            href="/admin/bookings"
            className="text-xs font-semibold text-crimson-700 hover:underline flex items-center gap-1"
          >
            <span>View All Bookings</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory-100 border-b border-[#E9DFCE] text-ink-700 font-semibold uppercase tracking-wider">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Venue & Slot</th>
                <th className="p-4">Event Date (IST)</th>
                <th className="p-4">Client</th>
                <th className="p-4">Deal (Paise)</th>
                <th className="p-4">Advance Paid</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9DFCE]">
              {recentBookings.map((b) => (
                <tr key={b.id} className="hover:bg-ivory-50/50 transition-colors">
                  <td className="p-4 font-mono font-bold text-crimson-700">
                    {b.bookingRef}
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-ink-900">
                      {b.venue.nameEn}
                    </div>
                    <div className="text-[11px] text-ink-500">
                      {b.slot} • {b.eventType}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-ink-900">
                    {formatISTDate(b.eventDate, "short")}
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-ink-900">
                      {b.clientName}
                    </div>
                    <div className="text-[11px] text-ink-500">
                      {b.clientPhone}
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-ink-900">
                    {formatMoneyPaise(b.totalAmountPaise)}
                  </td>
                  <td className="p-4 font-semibold text-forest-700">
                    {formatMoneyPaise(b.advancePaidPaise)}
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        b.status === "CONFIRMED"
                          ? "bg-forest-100 text-forest-800 border border-forest-300"
                          : b.status === "PENDING"
                          ? "bg-gold-100 text-gold-900 border border-gold-300"
                          : "bg-crimson-100 text-crimson-800"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

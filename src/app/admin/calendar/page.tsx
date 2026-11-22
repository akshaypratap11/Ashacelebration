import React from "react";
import { prisma } from "@/lib/prisma";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { formatISTDate } from "@/lib/ist-date";
import { ShieldCheck, Calendar, Lock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminCalendarPage() {
  // Fetch upcoming 90 days of bookings
  const now = new Date();
  const future = new Date();
  future.setDate(future.getDate() + 90);

  const bookings = await prisma.venueBooking.findMany({
    where: {
      eventDate: {
        gte: new Date(now.toISOString().slice(0, 10)),
        lte: future,
      },
      status: { in: ["CONFIRMED", "PENDING"] },
    },
    include: { venue: true },
    orderBy: { eventDate: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Badge variant="gold" className="mb-1">
            Availability Matrix
          </Badge>
          <h1 className="font-heading text-2xl font-bold text-ink-900">
            Venue Availability Calendar
          </h1>
          <p className="text-xs text-ink-600">
            Strict Zero-Double-Booking transaction protection active
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Marriage Lawn Calendar List */}
        <Card className="bg-white border-[#E9DFCE] p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gold-200">
            <div>
              <h2 className="font-heading text-lg font-bold text-ink-900">
                The Grand Marriage Lawn
              </h2>
              <span className="text-xs text-gold-700">1 Wedding Per 24-Hours Rule</span>
            </div>
            <div className="p-2 rounded bg-gold-100 text-gold-800">
              <Lock className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-2.5">
            {bookings
              .filter((b) => b.venue.slug === "marriage-lawn")
              .map((b) => (
                <div
                  key={b.id}
                  className="p-3 rounded-sm border border-gold-300 bg-gold-50/70 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-ink-900">
                      {formatISTDate(b.eventDate, "long")}
                    </div>
                    <div className="text-[11px] text-ink-600">
                      {b.clientName} ({b.eventType} • {b.slot})
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      b.status === "CONFIRMED"
                        ? "bg-forest-700 text-white"
                        : "bg-gold-700 text-white"
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
              ))}

            {bookings.filter((b) => b.venue.slug === "marriage-lawn").length === 0 && (
              <p className="text-xs text-ink-500 py-6 text-center">
                All dates currently open for Marriage Lawn bookings.
              </p>
            )}
          </div>
        </Card>

        {/* Party Lawn Calendar List */}
        <Card className="bg-white border-[#E9DFCE] p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gold-200">
            <div>
              <h2 className="font-heading text-lg font-bold text-ink-900">
                The Emerald Party Lawn
              </h2>
              <span className="text-xs text-crimson-700">Sangeet, Haldi & Cocktails</span>
            </div>
            <div className="p-2 rounded bg-crimson-100 text-crimson-800">
              <Calendar className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-2.5">
            {bookings
              .filter((b) => b.venue.slug === "party-lawn")
              .map((b) => (
                <div
                  key={b.id}
                  className="p-3 rounded-sm border border-crimson-200 bg-crimson-50/60 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-ink-900">
                      {formatISTDate(b.eventDate, "long")}
                    </div>
                    <div className="text-[11px] text-ink-600">
                      {b.clientName} ({b.eventType} • {b.slot})
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      b.status === "CONFIRMED"
                        ? "bg-forest-700 text-white"
                        : "bg-crimson-700 text-white"
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
              ))}

            {bookings.filter((b) => b.venue.slug === "party-lawn").length === 0 && (
              <p className="text-xs text-ink-500 py-6 text-center">
                All dates currently open for Party Lawn bookings.
              </p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

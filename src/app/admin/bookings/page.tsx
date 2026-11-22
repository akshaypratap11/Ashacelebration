import React from "react";
import { prisma } from "@/lib/prisma";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { formatMoneyPaise, formatISTDate } from "@/lib/ist-date";
import { updateBookingStatusAction } from "@/app/actions/admin";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const bookings = await prisma.venueBooking.findMany({
    orderBy: { eventDate: "asc" },
    include: { venue: true, payments: true },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Badge variant="gold" className="mb-1">
            Reservations Database
          </Badge>
          <h1 className="font-heading text-2xl font-bold text-ink-900">
            Venue Bookings & Requests
          </h1>
          <p className="text-xs text-ink-600">
            Manage confirmations, deposit settlements, and cancellations
          </p>
        </div>
      </div>

      <Card className="bg-white border-[#E9DFCE] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory-100 border-b border-[#E9DFCE] text-ink-700 font-semibold uppercase tracking-wider">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Venue & Slot</th>
                <th className="p-4">Event Date (IST)</th>
                <th className="p-4">Client Details</th>
                <th className="p-4">Financials (Paise)</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9DFCE]">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-ivory-50/50 transition-colors">
                  <td className="p-4 font-mono font-bold text-crimson-700">
                    {b.bookingRef}
                    {b.isOffline && (
                      <span className="block text-[9px] uppercase font-bold text-gold-700">
                        Offline Walk-in
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-ink-900">
                      {b.venue.nameEn}
                    </div>
                    <div className="text-[11px] text-ink-500">
                      {b.slot} • {b.eventType} ({b.guestCount} Guests)
                    </div>
                  </td>
                  <td className="p-4 font-medium text-ink-900">
                    {formatISTDate(b.eventDate, "long")}
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-ink-900">
                      {b.clientName}
                    </div>
                    <div className="text-[11px] text-ink-500">
                      {b.clientPhone} • {b.clientCity || "N/A"}
                    </div>
                  </td>
                  <td className="p-4 space-y-0.5">
                    <div className="text-ink-900 font-semibold">
                      Total: {formatMoneyPaise(b.totalAmountPaise)}
                    </div>
                    <div className="text-forest-700 font-medium">
                      Adv: {formatMoneyPaise(b.advancePaidPaise)}
                    </div>
                    <div className="text-ink-500 text-[10px]">
                      Due: {formatMoneyPaise(b.balanceDuePaise)}
                    </div>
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
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {b.status === "PENDING" && (
                        <form
                          action={async () => {
                            "use server";
                            await updateBookingStatusAction(
                              b.id,
                              "CONFIRMED",
                              Math.round(b.totalAmountPaise * 0.25)
                            );
                          }}
                        >
                          <button
                            type="submit"
                            className="px-2.5 py-1 bg-forest-700 text-white text-[11px] font-semibold rounded hover:bg-forest-800 transition-colors"
                          >
                            Mark Confirmed
                          </button>
                        </form>
                      )}

                      {b.status !== "CANCELLED" && (
                        <form
                          action={async () => {
                            "use server";
                            await updateBookingStatusAction(b.id, "CANCELLED");
                          }}
                        >
                          <button
                            type="submit"
                            className="px-2 py-1 text-crimson-700 hover:bg-crimson-50 rounded text-[11px] font-semibold transition-colors"
                          >
                            Cancel
                          </button>
                        </form>
                      )}
                    </div>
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

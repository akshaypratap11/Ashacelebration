import React from "react";
import { setRequestLocale } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { formatMoneyPaise, formatISTDate } from "@/lib/ist-date";
import { CheckCircle2 } from "lucide-react";
import { Link } from "@/i18n/routing";
import { SITE_CONTENT, isPlaceholder } from "@/data/site-content";

interface ConfirmationPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ ref?: string }>;
}

export default async function BookingConfirmationPage({
  params,
  searchParams,
}: ConfirmationPageProps) {
  const { locale } = await params;
  const { ref } = await searchParams;
  setRequestLocale(locale);

  const { business } = SITE_CONTENT;
  const hasWhatsapp = !isPlaceholder(business.whatsapp);

  const booking = ref
    ? await prisma.venueBooking.findUnique({
        where: { bookingRef: ref },
        include: { venue: true, payments: true },
      })
    : null;

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <Card ornate className="bg-white shadow-2xl border-gold-300">
          <div className="text-center pb-6 border-b border-gold-200">
            <CheckCircle2 className="w-14 h-14 text-forest-700 mx-auto mb-3" />
            <Badge variant="gold" className="mb-2">
              Reservation Locked in Database
            </Badge>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-900">
              Celebration Date Secured!
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 mt-1">
              Your venue date is protected by our zero-double-booking guarantee.
            </p>
          </div>

          {/* Receipt Breakdown */}
          <div className="py-6 space-y-4 text-xs sm:text-sm text-ink-800">
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-gold-200">
              <span className="text-ink-500">Booking Reference:</span>
              <span className="font-mono font-bold text-base text-crimson-700">
                {booking?.bookingRef || ref || "TBD"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink-500">Venue Space:</span>
              <span className="font-bold text-ink-900">
                {booking?.venue.nameEn || "Venue Space"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink-500">Event Date (IST):</span>
              <span className="font-bold text-ink-900">
                {booking ? formatISTDate(booking.eventDate, "long") : "Selected Date"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink-500">Slot & Occasion:</span>
              <span className="font-bold text-ink-900">
                {booking ? `${booking.slot} • ${booking.eventType}` : "TBD"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink-500">Primary Contact:</span>
              <span className="font-bold text-ink-900">
                {booking?.clientName || "Client"}
              </span>
            </div>

            {booking && booking.totalAmountPaise > 0 && (
              <div className="p-4 rounded-sm bg-gold-50 border border-gold-300 space-y-2 mt-4">
                <div className="flex items-center justify-between text-ink-700">
                  <span>Total Venue Deal:</span>
                  <span className="font-bold">
                    {formatMoneyPaise(booking.totalAmountPaise)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-forest-800 font-bold">
                  <span>Advance Token Confirmed:</span>
                  <span>{formatMoneyPaise(booking.advancePaidPaise)}</span>
                </div>
                <div className="flex items-center justify-between text-ink-600 text-xs pt-2 border-t border-gold-200">
                  <span>Remaining Balance Due:</span>
                  <span>{formatMoneyPaise(booking.balanceDuePaise)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Action CTAs */}
          <div className="pt-6 border-t border-gold-200 flex flex-col sm:flex-row gap-3">
            {hasWhatsapp && (
              <a
                href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}?text=Namaste%20Asha%20Celebration,%20my%20booking%20reference%20is%20${booking?.bookingRef || ref}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="whatsapp" className="w-full gap-2">
                  <span>Connect on WhatsApp</span>
                </Button>
              </a>
            )}

            <Link href="/" className="sm:w-auto">
              <Button variant="outline" className="w-full">
                <span>Return to Home</span>
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

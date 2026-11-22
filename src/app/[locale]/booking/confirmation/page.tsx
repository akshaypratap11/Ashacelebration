import React from "react";
import { Link } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { formatMoneyPaise, formatISTDate } from "@/lib/ist-date";
import { CheckCircle2 } from "lucide-react";
import { site, isPlaceholder } from "@/data/site-content";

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

  const hasWhatsapp = !isPlaceholder(site.whatsapp);

  const booking = ref
    ? await prisma.venueBooking.findUnique({
        where: { bookingRef: ref },
        include: { venue: true, payments: true },
      })
    : null;

  return (
    <div className="bg-ivory min-h-screen py-24 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-ivory-dark/30 border border-gold/40 rounded-[2px] p-6 sm:p-10 shadow-sm">
          <div className="text-center pb-6 border-b border-gold/20">
            <CheckCircle2 className="w-12 h-12 text-forest mx-auto mb-3" />
            <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block mb-1">
              Reservation Confirmed
            </span>
            <h1 className="text-h2 font-heading font-normal text-ink">
              Celebration Date Secured
            </h1>
            <GoldDivider className="my-2.5 opacity-60" />
            <p className="text-small font-light text-ink/75 mt-1">
              Your venue date is locked in our reservation ledger with zero-double-booking guarantee.
            </p>
          </div>

          {/* Receipt Breakdown */}
          <div className="py-6 space-y-4 text-xs sm:text-sm text-ink/85">
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-gold/25">
              <span className="text-ink/60">Booking Reference:</span>
              <span className="font-mono font-medium text-base text-maroon">
                {booking?.bookingRef || ref || "TBD"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink/60">Sanctuary Space:</span>
              <span className="font-medium text-ink">
                {booking?.venue.nameEn || "Venue Space"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink/60">Event Date (IST):</span>
              <span className="font-medium text-ink">
                {booking ? formatISTDate(booking.eventDate, "long") : "Selected Date"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink/60">Slot & Occasion:</span>
              <span className="font-medium text-ink">
                {booking ? `${booking.slot} • ${booking.eventType}` : "TBD"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-ink/60">Primary Contact:</span>
              <span className="font-medium text-ink">
                {booking?.clientName || "Client"}
              </span>
            </div>

            {booking && booking.totalAmountPaise > 0 && (
              <div className="p-4 rounded-[2px] bg-ivory border border-gold/30 space-y-2 mt-4">
                <div className="flex items-center justify-between text-ink/80">
                  <span>Total Venue Deal:</span>
                  <span className="font-medium">
                    {formatMoneyPaise(booking.totalAmountPaise)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-forest font-medium">
                  <span>Advance Token Confirmed:</span>
                  <span>{formatMoneyPaise(booking.advancePaidPaise)}</span>
                </div>
                <div className="flex items-center justify-between text-ink/60 text-xs pt-2 border-t border-gold/20">
                  <span>Remaining Balance Due:</span>
                  <span>{formatMoneyPaise(booking.balanceDuePaise)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Action CTAs */}
          <div className="pt-6 border-t border-gold/20 flex flex-col sm:flex-row gap-3">
            {hasWhatsapp && (
              <a
                href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}?text=Namaste%20Asha%20Celebration,%20my%20booking%20reference%20is%20${booking?.bookingRef || ref}.`}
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
        </div>
      </div>
    </div>
  );
}

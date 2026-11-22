import React from "react";
import { setRequestLocale } from "next-intl/server";
import { BookingWizard } from "@/components/booking/BookingWizard";

interface BookingPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    venue?: "marriage-lawn" | "party-lawn";
    date?: string;
    slot?: "FULL_DAY" | "MORNING" | "EVENING";
    type?: string;
    guests?: string;
  }>;
}

export default async function BookingPage({
  params,
  searchParams,
}: BookingPageProps) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);

  return (
    <div className="bg-ivory min-h-screen py-10">
      <BookingWizard
        initialVenue={query.venue}
        initialDate={query.date}
        initialSlot={query.slot}
        initialType={query.type}
        initialGuests={query.guests}
      />
    </div>
  );
}

// src/app/[locale]/track/page.tsx
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { TrackRequestClient } from "./TrackRequestClient";
import type { Locale } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Track Booking Request | Asha Celebration",
  description: "Track the real-time status of your booking request with your reference ID.",
  robots: {
    index: false,
    follow: false,
  },
};

interface TrackPageProps {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ ref?: string; phone?: string }>;
}

export default async function TrackPage({ params, searchParams }: TrackPageProps) {
  const { locale } = await params;
  const { ref, phone } = await searchParams;
  setRequestLocale(locale);

  return (
    <div className="bg-[#FAF5EC] text-ink min-h-[85vh] pt-28 sm:pt-36 pb-20 px-4 sm:px-6">
      <div className="max-w-xl mx-auto">
        <TrackRequestClient locale={locale} initialRef={ref} initialLast4={phone} />
      </div>
    </div>
  );
}

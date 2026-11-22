import React from "react";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { Worlds } from "@/components/sections/Worlds";
import { Stats } from "@/components/sections/Stats";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { HotelRoomsSection } from "@/components/sections/HotelRoomsSection";
import { Moments } from "@/components/sections/Moments";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { type Locale } from "@/data/site-content";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col">
      {/* Full-viewport Hero with embedded QuickCheck */}
      <Hero locale={locale as Locale} />

      {/* 3 Main Sanctuaries: Marriage Lawn, Party Lawn, Hotel */}
      <Worlds locale={locale as Locale} />

      {/* Animated Counter Stats (auto-hidden when empty) */}
      <Stats locale={locale as Locale} />

      {/* Boutique Hotel & Guest Rooms (auto-hidden when empty) */}
      <HotelRoomsSection />

      {/* Curated Packages (auto-hidden when empty) */}
      <PackagesSection />

      {/* Visual Splendor Moments Strip */}
      <Moments locale={locale as Locale} />

      {/* Questions & Answers (auto-hidden when empty) */}
      <FaqSection />

      {/* Visit & Contact Concierge */}
      <ContactSection />
    </div>
  );
}

import React from "react";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { AvailabilityChecker } from "@/components/sections/AvailabilityChecker";
import { VenuesGrid } from "@/components/sections/VenuesGrid";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { HotelRoomsSection } from "@/components/sections/HotelRoomsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* Floating Availability Engine */}
      <AvailabilityChecker />

      {/* 3 Main Sanctuaries: Marriage Lawn, Party Lawn, Hotel */}
      <VenuesGrid />

      {/* Boutique Hotel & 16 Suites */}
      <HotelRoomsSection />

      {/* Curated Packages */}
      <PackagesSection />

      {/* Visual Splendor Gallery */}
      <GallerySection />

      {/* Questions & Answers */}
      <FaqSection />

      {/* Visit & Contact Concierge */}
      <ContactSection />
    </div>
  );
}

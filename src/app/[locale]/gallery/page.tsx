import React from "react";
import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/sections/Navbar";
import { GallerySection } from "@/components/sections/GallerySection";
import { Footer } from "@/components/sections/Footer";
import { PersistentActions } from "@/components/sections/PersistentActions";
import type { Locale } from "@/content/site";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function GalleryPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const currentLocale = (locale === "hi" ? "hi" : "en") as Locale;

  return (
    <div className="bg-[#FAF5EC] text-ink min-h-screen flex flex-col">
      <Navbar locale={currentLocale} />
      <div className="pt-16 sm:pt-20 flex-1">
        <GallerySection locale={currentLocale} />
      </div>
      <Footer locale={currentLocale} />
      <PersistentActions locale={currentLocale} />
    </div>
  );
}

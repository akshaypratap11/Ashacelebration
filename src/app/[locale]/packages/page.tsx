import React from "react";
import { setRequestLocale } from "next-intl/server";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PackagesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="bg-[#FAF7F2] text-ink-900">
      <PackagesSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}

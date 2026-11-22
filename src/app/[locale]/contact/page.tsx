import React from "react";
import { setRequestLocale } from "next-intl/server";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="bg-[#FAF7F2] text-ink-900">
      <ContactSection />
      <FaqSection />
    </div>
  );
}

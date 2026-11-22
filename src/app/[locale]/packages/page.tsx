import React from "react";
import { setRequestLocale } from "next-intl/server";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Badge } from "@/ui/Badge";
import { RoyalFlourish } from "@/ui/Ornament";
import { SITE_CONTENT } from "@/data/site-content";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PackagesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { packages } = SITE_CONTENT;

  return (
    <div className="bg-[#FAF7F2] text-ink-900 py-12">
      {packages.length > 0 ? (
        <PackagesSection />
      ) : (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center py-16">
          <Badge variant="gold" className="mb-3">
            Celebration Offerings
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ink-900">
            Celebration Packages
          </h1>
          <RoyalFlourish className="my-3 opacity-80" />
          <p className="text-xs sm:text-sm text-ink-600 max-w-lg mx-auto leading-relaxed">
            Standard bundled packages will be published soon. In the meantime, custom proposals are shaped according to your guest count and chosen services.
          </p>
        </div>
      )}
      <ContactSection />
    </div>
  );
}

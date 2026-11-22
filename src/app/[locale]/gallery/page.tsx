import React from "react";
import { setRequestLocale } from "next-intl/server";
import { Badge } from "@/ui/Badge";
import { RoyalFlourish } from "@/ui/Ornament";
import { Button } from "@/ui/Button";
import { PlaceholderImage } from "@/ui/PlaceholderImage";
import { Link } from "@/i18n/routing";
import { Calendar } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function GalleryPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const { galleryPlaceholders } = SITE_CONTENT;

  return (
    <div className="bg-[#FAF7F2] text-ink-900 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3">
            Photo Archive
          </Badge>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ink-900">
            Celebration Gallery
          </h1>
          <RoyalFlourish className="my-3 opacity-80" />
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            Photographic previews for Asha Celebration.
          </p>
        </div>

        {/* Placeholders Grid (Requirement 4: Never use any external or old images) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryPlaceholders.map((item) => (
            <PlaceholderImage
              key={item.id}
              label={item.label}
              sublabel="Asha Celebration"
              aspectRatio="aspect-[16/11]"
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/booking">
            <Button variant="gold" size="lg" className="gap-2 font-bold shadow-lg">
              <Calendar className="w-5 h-5 text-ink-900" />
              <span>Check Date Availability</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

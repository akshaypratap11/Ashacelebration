import React from "react";
import { Link } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { Card } from "@/ui/Card";
import { RoyalFlourish } from "@/ui/Ornament";
import { PlaceholderImage } from "@/ui/PlaceholderImage";
import { Calendar, Phone } from "lucide-react";
import { SITE_CONTENT, hasRealContent, isPlaceholder } from "@/data/site-content";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HotelPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const currentLocale = locale as "en" | "hi";

  const venue = SITE_CONTENT.venues.hotel;
  const { rooms, business } = SITE_CONTENT;
  const hasPhone = !isPlaceholder(business.phone);

  return (
    <div className="bg-[#FAF7F2] text-ink-900 pb-20">
      {/* Hero Banner with PlaceholderImage (Requirement 4) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <PlaceholderImage
          label={venue.imagePlaceholderLabel}
          sublabel="Asha Celebration Guest Accommodations"
          aspectRatio="aspect-[21/9] min-h-[320px]"
          className="shadow-sm"
        />

        <div className="text-center mt-8 max-w-3xl mx-auto">
          <Badge variant="forest" className="mb-2">
            Asha Celebration
          </Badge>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ink-900">
            {venue.name[currentLocale]}
          </h1>
          <RoyalFlourish className="my-2.5 opacity-80" />
          <p className="text-base text-ink-600 font-light">
            On-premises accommodations for your wedding guests and family.
          </p>
        </div>
      </div>

      {/* Main Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card ornate className="bg-white">
              <h2 className="font-heading text-2xl font-bold text-ink-900 mb-4">
                Accommodations Overview
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">
                {venue.description[currentLocale]}
              </p>
            </Card>

            {/* Room list if populated per Rule 3 */}
            {rooms.length > 0 && (
              <div className="space-y-6">
                {rooms.map((room) => (
                  <Card key={room.id} className="p-6 bg-white">
                    <h3 className="font-heading text-xl font-bold text-ink-900">
                      {room.name[currentLocale]}
                    </h3>
                    <div className="text-sm font-bold text-crimson-700 my-2">
                      {room.price[currentLocale]}
                    </div>
                    <p className="text-xs text-ink-600">{room.description[currentLocale]}</p>
                  </Card>
                ))}
              </div>
            )}

            {/* Photo Placeholders Grid (Requirement 4) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PlaceholderImage
                label="Hotel Suite Photography"
                sublabel="To be uploaded"
                aspectRatio="aspect-[16/10]"
              />
              <PlaceholderImage
                label="Guest Room Interior"
                sublabel="To be uploaded"
                aspectRatio="aspect-[16/10]"
              />
            </div>
          </div>

          {/* Right Column: Inquiries */}
          <div>
            <Card ornate className="bg-white sticky top-28 border-gold-300 shadow-xl">
              <div className="pb-4 border-b border-gold-200">
                <span className="text-xs uppercase tracking-wider text-gold-700 font-semibold">
                  Room Tariff
                </span>
                <div className="font-heading text-3xl font-extrabold text-crimson-700 mt-1">
                  {venue.priceNote[currentLocale]}
                </div>
                <div className="text-xs text-ink-500">
                  Included or booked with event reservation
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <Link href="/booking?venue=hotel" className="block w-full">
                  <Button variant="gold" size="lg" className="w-full gap-2 font-bold shadow-md">
                    <Calendar className="w-4 h-4 text-ink-900" />
                    <span>Inquire About Rooms</span>
                  </Button>
                </Link>

                {hasPhone && (
                  <a href={`tel:${business.phone}`} className="block w-full">
                    <Button variant="outline" className="w-full gap-2">
                      <Phone className="w-4 h-4 text-crimson-700" />
                      <span>Call Concierge</span>
                    </Button>
                  </a>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

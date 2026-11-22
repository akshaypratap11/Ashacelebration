import React from "react";
import { Link } from "@/i18n/routing";
import { getLocale } from "next-intl/server";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { PlaceholderImage } from "@/ui/PlaceholderImage";
import { ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

export async function HotelRoomsSection() {
  const locale = (await getLocale()) as "en" | "hi";
  const { rooms, venues } = SITE_CONTENT;

  // RULE 3: "Sections with no real data must be hidden, not filled with fake text."
  if (!rooms || rooms.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F2] text-ink-900 border-b border-gold-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-800 bg-gold-100 px-3 py-1 rounded-sm border border-gold-300/50">
            Guest Accommodations
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-3">
            Hotel & Guest Rooms
          </h2>
          <RoyalFlourish className="my-2.5 opacity-80" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room: any) => (
            <Card key={room.id} className="flex flex-col justify-between bg-white">
              <div>
                <div className="p-3 pb-0">
                  <PlaceholderImage
                    label={room.imagePlaceholderLabel}
                    sublabel={room.name[locale]}
                    aspectRatio="aspect-[16/10]"
                  />
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-gold-700 font-semibold block">
                      {room.category[locale]}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-ink-900 mt-0.5">
                      {room.name[locale]}
                    </h3>
                    <div className="text-xs text-crimson-700 font-bold mt-1">
                      {room.price[locale]}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                    {room.description[locale]}
                  </p>

                  {room.amenities[locale].length > 0 && (
                    <div className="pt-2 border-t border-gold-200/50">
                      <ul className="space-y-1.5 text-xs text-ink-700">
                        {room.amenities[locale].map((amenity: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                            <span>{amenity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link href="/hotel" className="block w-full">
                  <Button variant="outline" className="w-full justify-between">
                    <span>Room Details</span>
                    <ArrowRight className="w-4 h-4 text-gold-600" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

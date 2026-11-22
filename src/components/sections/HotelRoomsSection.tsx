import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { Bed, Sparkles, Wifi, Coffee, ShowerHead, ArrowRight } from "lucide-react";

export async function HotelRoomsSection() {
  const t = await getTranslations("hotelSection");

  const rooms = [
    {
      id: "bridal-suite",
      title: t("bridalSuite"),
      category: "Maharaja Suite (2 Units)",
      desc: t("bridalSuiteDesc"),
      image: "/images/gallery/gallery-02.jpeg",
      price: "₹6,500 / night",
      badge: "Complimentary with Wedding",
      amenities: ["Hollywood Vanity Mirrors", "Private Family Lounge", "Jacuzzi & Rain Shower", "King Bed + Velvet Divan"],
    },
    {
      id: "deluxe-ac",
      title: t("deluxeRoom"),
      category: "Deluxe AC (11 Units)",
      desc: t("deluxeRoomDesc"),
      image: "/images/gallery/gallery-05.jpeg",
      price: "₹3,500 / night",
      badge: "Guest Favorite",
      amenities: ["Split Air Conditioner", "King/Queen Spring Mattresses", "24/7 Hot Water Geyser", "High-Speed Wi-Fi"],
    },
    {
      id: "executive-suite",
      title: "Royal Executive Suite",
      category: "Executive Balcony (3 Units)",
      desc: "Spacious corner suites overlooking the lush lawns, featuring private balconies, tea-coffee bar, and workstation.",
      image: "/images/gallery/gallery-07.jpeg",
      price: "₹4,500 / night",
      badge: "Lawn View",
      amenities: ["Private Lawn Balcony", "Tea & Coffee Kettle", "Room Dining Service", "Smart HD LED TV"],
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-ink-900 border-b border-gold-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="forest" className="mb-3">
            {t("badge")}
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-900">
            {t("title")}
          </h2>
          <RoyalFlourish className="my-3 opacity-80" />
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Room Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card
              key={room.id}
              className="flex flex-col justify-between bg-white hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="gold" className="bg-white/95 backdrop-blur-xs font-semibold">
                      {room.badge}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-ink-900/85 backdrop-blur-xs text-gold-300 text-xs font-bold px-3 py-1 rounded-sm border border-gold-400/30">
                    {room.price}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-gold-700 font-semibold">
                      {room.category}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-ink-900 mt-0.5">
                      {room.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                    {room.desc}
                  </p>

                  <div className="pt-2 border-t border-gold-200/50">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 mb-2">
                      Room Amenities
                    </p>
                    <ul className="grid grid-cols-1 gap-1.5 text-xs text-ink-700">
                      {room.amenities.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link href="/hotel" className="block w-full">
                  <Button variant="outline" className="w-full justify-between">
                    <span>Explore Suite & Details</span>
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

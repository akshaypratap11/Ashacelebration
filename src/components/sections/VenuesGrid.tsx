import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { Users, Maximize2, BedDouble, Check, ArrowRight } from "lucide-react";

export async function VenuesGrid() {
  const tSec = await getTranslations("venuesSection");
  const tM = await getTranslations("marriageLawn");
  const tP = await getTranslations("partyLawn");
  const tH = await getTranslations("hotelSection");

  const venues = [
    {
      id: "marriage-lawn",
      title: tM("title"),
      tag: tM("tag"),
      image: "/images/hero/hero-wide.jpeg",
      capacity: tM("capacity"),
      size: tM("size"),
      priceNote: tM("priceNote"),
      summary: tM("summary"),
      features: [
        "Elevated ceremonial Mandap stage with 360° visibility",
        "Dual bridal air-conditioned preparation suites with attached washrooms",
        "Expansive dining pavilion accommodating 40+ live banquet counters",
        "Dedicated 250 kVA DG generator power backup with zero interruption",
      ],
      href: "/marriage-lawn",
      cta: tM("cta"),
      badge: "Flagship Wedding Ground",
      badgeVariant: "gold" as const,
    },
    {
      id: "party-lawn",
      title: tP("title"),
      tag: tP("tag"),
      image: "/images/gallery/gallery-09.jpeg",
      capacity: tP("capacity"),
      size: tP("size"),
      priceNote: tP("priceNote"),
      summary: tP("summary"),
      features: [
        "Performance stage designed for high-energy Sangeet dance battles",
        "Amber fairy-light canopy integrated across palm trees",
        "Beverage bar & live food cabana setups with stone walkways",
        "Flexible morning, afternoon, and evening slot availability",
      ],
      href: "/party-lawn",
      cta: tP("cta"),
      badge: "Sangeet & Cocktails",
      badgeVariant: "crimson" as const,
    },
    {
      id: "hotel-rooms",
      title: tH("title"),
      tag: "16 Luxury On-Site AC Rooms & Suites",
      image: "/images/gallery/gallery-02.jpeg",
      capacity: "Up to 50 Stay Guests",
      size: "16 Furnished Suites",
      priceNote: "From ₹3,500 / night",
      summary: tH("subtitle"),
      features: [
        "Bridal Maharaja Suite with Hollywood makeup vanity & lounge",
        "Deluxe AC Rooms with plush spring mattresses & clean linens",
        "Direct venue ground access — elders never need to climb stairs",
        "24/7 Hot water, high-speed Wi-Fi & round-the-clock room service",
      ],
      href: "/hotel",
      cta: tH("cta"),
      badge: "Boutique Hospitality",
      badgeVariant: "forest" as const,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-ink-900 border-b border-gold-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3">
            {tSec("badge")}
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-900">
            {tSec("title")}
          </h2>
          <RoyalFlourish className="my-3 opacity-80" />
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            {tSec("subtitle")}
          </p>
        </div>

        {/* 3-card Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {venues.map((venue) => (
            <Card
              key={venue.id}
              className="flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300 bg-white"
            >
              <div>
                {/* Image Container with Badges */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <Image
                    src={venue.image}
                    alt={venue.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-black/30" />
                  <div className="absolute top-4 left-4">
                    <Badge variant={venue.badgeVariant} className="bg-white/95 backdrop-blur-xs font-semibold">
                      {venue.badge}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-xs uppercase tracking-widest text-gold-300 font-medium">
                      {venue.priceNote}
                    </div>
                    <div className="font-heading text-xl font-bold">
                      {venue.title}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                    {venue.summary}
                  </p>

                  {/* Quick specs strip */}
                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-gold-200/50 text-xs text-ink-700">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-crimson-700 shrink-0" />
                      <span className="font-medium">{venue.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Maximize2 className="w-4 h-4 text-gold-600 shrink-0" />
                      <span className="font-medium">{venue.size}</span>
                    </div>
                  </div>

                  {/* Bullet features */}
                  <ul className="space-y-2.5 text-xs text-ink-700">
                    {venue.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link href={venue.href} className="block w-full">
                  <Button
                    variant="outline"
                    className="w-full justify-between group-hover:bg-crimson-700 group-hover:text-white group-hover:border-crimson-700 transition-colors"
                  >
                    <span>{venue.cta}</span>
                    <ArrowRight className="w-4 h-4 text-gold-600 group-hover:text-white transition-colors" />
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

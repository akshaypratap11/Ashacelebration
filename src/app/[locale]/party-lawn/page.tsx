import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { Card } from "@/ui/Card";
import { RoyalFlourish } from "@/ui/Ornament";
import {
  Users,
  Maximize2,
  Sparkles,
  Music,
  CheckCircle2,
  Calendar,
  Phone,
  GlassWater,
} from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PartyLawnPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tP = await getTranslations("partyLawn");

  const highlights = [
    {
      title: "Integrated Amphitheatre Sangeet Stage",
      desc: "Equipped with professional acoustic trussing and heavy sound buffers for spirited Bollywood choreography and live musical acts.",
    },
    {
      title: "Amber Tree Canopy & Fairy Lighting",
      desc: "Hundreds of fairy string lights woven through palm trees casting a warm, romantic glow over the entire manicured turf.",
    },
    {
      title: "Cabana Bar & Live Food Kiosks",
      desc: "Stone-paved perimeter with bespoke cabanas ideal for cocktail bars, chaat stations, and mocktail lounges.",
    },
    {
      title: "Flexible Time Slot Selection",
      desc: "Choose between sunlit daytime Haldi/Mehendi slots or vibrant evening Sangeet & anniversary banquets.",
    },
    {
      title: "Seamless Suite Access",
      desc: "Direct walkway connecting the lawn to our boutique hotel rooms for effortless costume changes and artist prep.",
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-ink-900 pb-20">
      {/* Hero Banner */}
      <div className="relative h-[60vh] min-h-[420px] w-full flex items-center justify-center text-center text-white overflow-hidden">
        <Image
          src="/images/gallery/gallery-09.jpeg"
          alt="The Emerald Party Lawn"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171513] via-[#171513]/60 to-black/40" />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <Badge variant="crimson" className="bg-crimson-500/20 text-crimson-200 border-crimson-400/50 mb-3">
            Sangeet, Haldi & Cocktails
          </Badge>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAF7EE]">
            {tP("title")}
          </h1>
          <RoyalFlourish className="my-3 opacity-90 text-gold-400" />
          <p className="text-base sm:text-lg text-ivory-200/90 max-w-2xl mx-auto font-light">
            {tP("tag")}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gold-300 font-semibold">
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-sm border border-gold-400/30">
              <Users className="w-4 h-4 text-gold-400" />
              <span>150 - 600 Guests</span>
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-sm border border-gold-400/30">
              <Maximize2 className="w-4 h-4 text-gold-400" />
              <span>20,000 sq. ft. Landscaped Garden</span>
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-sm border border-gold-400/30">
              <Music className="w-4 h-4 text-gold-400" />
              <span>Dedicated Sangeet Stage</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Cols: Description & Highlights */}
          <div className="lg:col-span-2 space-y-8">
            <Card ornate className="bg-white">
              <h2 className="font-heading text-2xl font-bold text-ink-900 mb-4">
                The Festive Heart of Pre-Wedding Merriment
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed mb-4">
                {tP("summary")}
              </p>
              <p className="text-sm text-ink-600 leading-relaxed">
                Whether you envision a sunny morning Haldi ceremony drenched in yellow marigold florals or a pulsating twilight Sangeet with state-of-the-art concert lighting, the Emerald Party Lawn offers an intimate sanctuary where family members bond and celebrate freely.
              </p>

              <div className="mt-8 pt-8 border-t border-gold-200/60">
                <h3 className="font-heading text-xl font-bold text-ink-900 mb-6">
                  Party Lawn Features & Amenities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {highlights.map((h, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center gap-2 text-crimson-700 font-bold text-sm">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{h.title}</span>
                      </div>
                      <p className="text-xs text-ink-600 leading-relaxed pl-6">
                        {h.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Photo Showcase */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative h-64 rounded-sm overflow-hidden border border-gold-200 shadow-xs">
                <Image
                  src="/images/gallery/gallery-06.jpeg"
                  alt="Party Lawn Seating Setup"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded">
                  Evening Banquet Lounge
                </div>
              </div>
              <div className="relative h-64 rounded-sm overflow-hidden border border-gold-200 shadow-xs">
                <Image
                  src="/images/gallery/gallery-07.jpeg"
                  alt="Party Lawn Stage & Lighting"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded">
                  Festive Stage & Arches
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Booking Card */}
          <div>
            <Card ornate className="bg-white sticky top-28 border-gold-300 shadow-xl">
              <div className="pb-4 border-b border-gold-200">
                <span className="text-xs uppercase tracking-wider text-gold-700 font-semibold">
                  Party Lawn Rental
                </span>
                <div className="font-heading text-3xl font-extrabold text-crimson-700 mt-1">
                  ₹75,000
                </div>
                <div className="text-xs text-ink-500">
                  Per Slot (Morning / Evening / Sangeet)
                </div>
              </div>

              <div className="py-5 space-y-3 text-xs text-ink-700 border-b border-gold-200">
                <div className="flex items-center justify-between">
                  <span>Capacity:</span>
                  <span className="font-bold text-ink-900">150 - 600 Guests</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Power Backup:</span>
                  <span className="font-bold text-forest-700">100% DG Generator Included</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Sangeet Stage:</span>
                  <span className="font-bold text-ink-900">Integrated Platform Included</span>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <Link href="/booking?venue=party-lawn" className="block w-full">
                  <Button variant="gold" size="lg" className="w-full gap-2 font-bold shadow-md">
                    <Calendar className="w-4 h-4 text-ink-900" />
                    <span>Check Dates & Book</span>
                  </Button>
                </Link>

                <a
                  href="tel:+919458586766"
                  className="block w-full"
                >
                  <Button variant="outline" className="w-full gap-2">
                    <Phone className="w-4 h-4 text-crimson-700" />
                    <span>Inquire via Phone</span>
                  </Button>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

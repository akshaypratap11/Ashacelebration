import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { Card } from "@/ui/Card";
import { RoyalFlourish } from "@/ui/Ornament";
import {
  Bed,
  Sparkles,
  Wifi,
  ShowerHead,
  Coffee,
  CheckCircle2,
  Calendar,
  Phone,
  ShieldCheck,
} from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HotelPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tH = await getTranslations("hotelSection");

  const suites = [
    {
      title: "Bridal Maharaja Suite (Suites 101 & 102)",
      tag: "Complimentary with Grand Wedding Lawn Booking",
      price: "₹6,500 / night",
      image: "/images/gallery/gallery-02.jpeg",
      desc: "Designed specifically for the bride and groom. 450 sq.ft. palatial suite featuring dedicated Hollywood vanity mirrors with daylight lighting, full-length dressing glass, private family sitting room for pre-wedding blessings, and luxury rain bath.",
      amenities: [
        "Hollywood Vanity Makeup Mirror with Daylight Bulbs",
        "Full Length Dressing Mirrors & Wardrobes",
        "King-Size Luxury Spring Mattress",
        "Separate Bride Sitting Lounge",
        "High-Speed Wi-Fi & Smart HD TV",
        "Round-the-clock Room Dining Service",
      ],
    },
    {
      title: "Royal Executive Suites (Suites 103, 104, 105)",
      tag: "Lawn Overlook with Private Balconies",
      price: "₹4,500 / night",
      image: "/images/gallery/gallery-07.jpeg",
      desc: "Spacious corner suites with direct panoramic views of the illuminated celebration lawns. Perfect for the parents of the couple, elder dignitaries, and special VIP family guests.",
      amenities: [
        "Private Balcony overlooking Celebration Grounds",
        "King-size Bed with High Thread-Count Linens",
        "Tea & Coffee Kettle Station",
        "Split Air Conditioning & Soundproof Glazing",
      ],
    },
    {
      title: "Deluxe AC Rooms (Rooms 201 - 211)",
      tag: "11 Fully Furnished Air-Conditioned Rooms",
      price: "₹3,500 / night",
      image: "/images/gallery/gallery-05.jpeg",
      desc: "Impeccably clean, air-conditioned guest havens designed to ensure out-of-town Baraatis and families relax in comfort without travelling across the city after late-night wedding festivities.",
      amenities: [
        "Queen / Twin Bedding Configurations",
        "24/7 Geyser & Continuous Hot Water",
        "Attached Modern Western Bathroom",
        "Daily Housekeeping & Linen Refresh",
      ],
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-ink-900 pb-20">
      {/* Hero Banner */}
      <div className="relative h-[55vh] min-h-[380px] w-full flex items-center justify-center text-center text-white overflow-hidden">
        <Image
          src="/images/gallery/gallery-02.jpeg"
          alt="Asha Celebration Boutique Hotel & Suites"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171513] via-[#171513]/60 to-black/40" />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <Badge variant="forest" className="bg-forest-500/20 text-forest-200 border-forest-400/50 mb-3">
            On-Premises Luxury Stay
          </Badge>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAF7EE]">
            Boutique Hotel & 16 Suites
          </h1>
          <RoyalFlourish className="my-3 opacity-90 text-gold-400" />
          <p className="text-base sm:text-lg text-ivory-200/90 max-w-2xl mx-auto font-light">
            Keep your closest family, elders, and baraatis under one roof — steps from the celebration lawns.
          </p>
        </div>
      </div>

      {/* Main Suite Breakdown */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-12">
        {suites.map((suite, idx) => (
          <Card key={idx} ornate className="bg-white shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Image */}
              <div className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-sm overflow-hidden border border-gold-200">
                <Image
                  src={suite.image}
                  alt={suite.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="gold" className="bg-white/95 font-semibold">
                    {suite.tag}
                  </Badge>
                </div>
                <div className="absolute bottom-3 right-3 bg-ink-900/90 text-gold-300 font-bold text-sm px-3 py-1.5 rounded-sm border border-gold-400/30">
                  {suite.price}
                </div>
              </div>

              {/* Suite Information */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-ink-900">
                    {suite.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed mt-2">
                    {suite.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-gold-200/60">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-800 mb-2.5">
                    Suite Amenities & Comforts
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink-700">
                    {suite.amenities.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link href="/booking">
                    <Button variant="gold" size="default" className="gap-2 font-semibold">
                      <Calendar className="w-4 h-4 text-ink-900" />
                      <span>Book Suite</span>
                    </Button>
                  </Link>
                  <a href="tel:+919458586766">
                    <Button variant="outline" size="default" className="gap-2">
                      <Phone className="w-4 h-4 text-crimson-700" />
                      <span>Reserve via Concierge</span>
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

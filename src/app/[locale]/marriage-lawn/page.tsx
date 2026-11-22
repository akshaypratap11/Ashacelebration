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
  Zap,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Phone,
  BedDouble,
} from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function MarriageLawnPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tM = await getTranslations("marriageLawn");

  const highlights = [
    {
      title: "Elevated Grand Mandap Stage",
      desc: "Architecturally elevated ceremonial platform ensuring unhindered 360-degree viewing for up to 2,000 seated wedding guests.",
    },
    {
      title: "120-Ft Illuminated Baraat Aisle",
      desc: "Wide royal procession corridor adorned with ornamental street lamps and hanging chandeliers for majestic Baraat entries.",
    },
    {
      title: "Two Bridal Maharaja Suites",
      desc: "Fully air-conditioned luxury dressing chambers with Hollywood salon mirrors, private washrooms, and bridal relaxation salons.",
    },
    {
      title: "40+ Counter Dining Pavilion",
      desc: "Covered, paved banqueting court designed for smooth buffet traffic flow and live interactive culinary stations.",
    },
    {
      title: "100% 250 kVA DG Generator Power Backup",
      desc: "Heavy-duty soundless generator running continuously throughout the event so lighting, air conditioning, and music never stall.",
    },
    {
      title: "Valet Parking for 250+ Cars",
      desc: "Spacious dedicated parking ground staffed by professional valet attendants and 24/7 security surveillance.",
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-ink-900 pb-20">
      {/* Hero Banner */}
      <div className="relative h-[60vh] min-h-[420px] w-full flex items-center justify-center text-center text-white overflow-hidden">
        <Image
          src="/images/hero/hero-wide.jpeg"
          alt="The Grand Marriage Lawn"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171513] via-[#171513]/60 to-black/40" />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <Badge variant="gold" className="bg-gold-500/20 text-gold-300 border-gold-400/50 mb-3">
            Flagship Venue Ground
          </Badge>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAF7EE]">
            {tM("title")}
          </h1>
          <RoyalFlourish className="my-3 opacity-90 text-gold-400" />
          <p className="text-base sm:text-lg text-ivory-200/90 max-w-2xl mx-auto font-light">
            {tM("tag")}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gold-300 font-semibold">
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-sm border border-gold-400/30">
              <Users className="w-4 h-4 text-gold-400" />
              <span>800 - 2,000 Guests</span>
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-sm border border-gold-400/30">
              <Maximize2 className="w-4 h-4 text-gold-400" />
              <span>45,000 sq. ft. Manicured Lawn</span>
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-sm border border-gold-400/30">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>1 Wedding / Day Exclusive</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Cols: Description & Specifications */}
          <div className="lg:col-span-2 space-y-8">
            <Card ornate className="bg-white">
              <h2 className="font-heading text-2xl font-bold text-ink-900 mb-4">
                The Epitome of Grand Indian Weddings
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed mb-4">
                {tM("summary")}
              </p>
              <p className="text-sm text-ink-600 leading-relaxed">
                Every detail of the Grand Marriage Lawn has been engineered to honour timeless Vedic rituals. The sprawling lawns accommodate grand mandap trusses, monumental floral backdrops, brass-adorned hawan kunds, and expansive guest seating while ensuring seamless circulation for dining and hospitality.
              </p>

              <div className="mt-8 pt-8 border-t border-gold-200/60">
                <h3 className="font-heading text-xl font-bold text-ink-900 mb-6">
                  Key Venue Architectural Specifications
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
                  src="/images/gallery/gallery-01.jpeg"
                  alt="Marriage Lawn Mandap Setup"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded">
                  Ceremonial Mandap Platform
                </div>
              </div>
              <div className="relative h-64 rounded-sm overflow-hidden border border-gold-200 shadow-xs">
                <Image
                  src="/images/gallery/gallery-08.jpeg"
                  alt="Marriage Lawn Baraat Walkway"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded">
                  Illuminated Baraat Passage
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Booking Card */}
          <div>
            <Card ornate className="bg-white sticky top-28 border-gold-300 shadow-xl">
              <div className="pb-4 border-b border-gold-200">
                <span className="text-xs uppercase tracking-wider text-gold-700 font-semibold">
                  Transparent Lawn Rental
                </span>
                <div className="font-heading text-3xl font-extrabold text-crimson-700 mt-1">
                  ₹1,80,000
                </div>
                <div className="text-xs text-ink-500">
                  Full 24-Hour Exclusive Access
                </div>
              </div>

              <div className="py-5 space-y-3 text-xs text-ink-700 border-b border-gold-200">
                <div className="flex items-center justify-between">
                  <span>Capacity:</span>
                  <span className="font-bold text-ink-900">800 - 2,000 Guests</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Included Suites:</span>
                  <span className="font-bold text-forest-700">Bridal Maharaja Suite + 2 AC Rooms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Power Backup:</span>
                  <span className="font-bold text-ink-900">100% 250 kVA DG Generator</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Valet Staff:</span>
                  <span className="font-bold text-ink-900">Included for 250+ Cars</span>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <Link href="/booking?venue=marriage-lawn" className="block w-full">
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
                    <span>Speak with Venue Director</span>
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

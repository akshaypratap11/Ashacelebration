import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { RoyalFlourish } from "@/ui/Ornament";
import { Calendar, Users, Trees, BedDouble, ShieldCheck, ArrowRight } from "lucide-react";

export async function Hero() {
  const t = await getTranslations("hero");
  const tNav = await getTranslations("nav");

  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#171513] text-ivory-100">
      {/* Background Hero Image with Handcrafted Vignette */}
      <div className="absolute inset-0 z-0 select-none">
        <Image
          src="/images/hero/hero-wide.jpeg"
          alt="Illuminated Asha Celebration Marriage Lawn and Banquet"
          fill
          priority
          className="object-cover object-center opacity-40 scale-105 transition-transform duration-1000"
          sizes="100vw"
        />
        {/* Editorial Warm Multi-Stop Vignette Overlay (Rich Maroon & Charcoal, NO PURPLE) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100F] via-[#1D1A18]/70 to-[#2A0E13]/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#171513]/40 to-[#12100F]/90" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 lg:pt-24 pb-8 flex-1 flex flex-col justify-center items-center text-center">
        {/* Badge & Crown Flourish */}
        <div className="inline-flex flex-col items-center mb-4 sm:mb-6 animate-fade-in">
          <Badge variant="gold" className="bg-gold-500/20 text-gold-300 border-gold-400/40 backdrop-blur-xs mb-3">
            {t("badge")}
          </Badge>
          <RoyalFlourish className="opacity-90 scale-90 sm:scale-100 text-gold-400" />
        </div>

        {/* Majestic Editorial Heading */}
        <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#FAF7EE] max-w-4xl mx-auto leading-[1.15] sm:leading-[1.12]">
          <span>{t("titleLine1")} </span>
          <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400">
            {t("titleLine2")}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-ivory-200/90 max-w-2xl mx-auto font-light leading-relaxed">
          {t("subtitle")}
        </p>

        {/* Mobile-first Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <Link href="/booking" className="w-full sm:w-auto">
            <Button
              variant="gold"
              size="lg"
              className="w-full sm:w-auto gap-2.5 text-ink-950 font-semibold shadow-xl shadow-gold-950/40"
            >
              <Calendar className="w-5 h-5 text-ink-900" />
              <span>{t("ctaBook")}</span>
            </Button>
          </Link>

          <Link href="/marriage-lawn" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto gap-2 border-gold-400/50 text-gold-200 hover:bg-gold-500/10 hover:text-gold-100 hover:border-gold-300"
            >
              <span>{t("ctaExplore")}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Editorial Statistics Bar (Mobile-friendly horizontal grid) */}
      <div className="relative z-10 w-full border-t border-gold-500/20 bg-[#12100F]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-gold-500/15">
            {/* Stat 1: Guests */}
            <div className="flex items-center gap-3 sm:justify-center pt-2 sm:pt-0">
              <div className="p-2.5 rounded-sm bg-gold-500/10 border border-gold-500/30 text-gold-400">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading text-base sm:text-lg font-bold text-ivory-100">
                  {t("statGuests")}
                </div>
                <div className="text-xs text-ivory-200/70">{t("statGuestsSub")}</div>
              </div>
            </div>

            {/* Stat 2: Lawns */}
            <div className="flex items-center gap-3 sm:justify-center pt-2 sm:pt-0">
              <div className="p-2.5 rounded-sm bg-gold-500/10 border border-gold-500/30 text-gold-400">
                <Trees className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading text-base sm:text-lg font-bold text-ivory-100">
                  {t("statLawns")}
                </div>
                <div className="text-xs text-ivory-200/70">{t("statLawnsSub")}</div>
              </div>
            </div>

            {/* Stat 3: Hotel */}
            <div className="flex items-center gap-3 sm:justify-center pt-2 sm:pt-0">
              <div className="p-2.5 rounded-sm bg-gold-500/10 border border-gold-500/30 text-gold-400">
                <BedDouble className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading text-base sm:text-lg font-bold text-ivory-100">
                  {t("statRooms")}
                </div>
                <div className="text-xs text-ivory-200/70">{t("statRoomsSub")}</div>
              </div>
            </div>

            {/* Stat 4: Exclusivity */}
            <div className="flex items-center gap-3 sm:justify-center pt-2 sm:pt-0">
              <div className="p-2.5 rounded-sm bg-gold-500/10 border border-gold-500/30 text-gold-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-heading text-base sm:text-lg font-bold text-ivory-100">
                  {t("statExclusivity")}
                </div>
                <div className="text-xs text-ivory-200/70">{t("statExclusivitySub")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

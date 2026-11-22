import React from "react";
import { Link } from "@/i18n/routing";
import { getTranslations, getLocale } from "next-intl/server";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { PlaceholderImage } from "@/ui/PlaceholderImage";
import { Calendar, ArrowRight } from "lucide-react";
import { SITE_CONTENT, hasRealContent } from "@/data/site-content";

export async function Hero() {
  const t = await getTranslations("hero");
  const locale = (await getLocale()) as "en" | "hi";
  const { hero, business } = SITE_CONTENT;

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden bg-[#FAF7F2] text-ink-900 border-b border-gold-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Editorial Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex flex-col items-center lg:items-start">
              {hasRealContent(hero.badge, locale) && (
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-800 bg-gold-100/80 px-3 py-1 rounded-sm border border-gold-300/50 mb-3">
                  {hero.badge[locale]}
                </span>
              )}
              <RoyalFlourish className="opacity-90 text-gold-500 scale-90 -ml-2" />
            </div>

            {/* Main Heading (Text-only Wordmark & Proposition) */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-900 leading-[1.15]">
              <span>{hero.headingLine1[locale]}</span>
              <span className="block mt-1 sm:mt-2 text-crimson-700 text-2xl sm:text-4xl lg:text-5xl font-semibold">
                {hero.headingLine2[locale]}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-ink-600 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              {hero.subtitle[locale]}
            </p>

            {/* Mobile-first Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
              <Link href="/booking" className="w-full sm:w-auto">
                <Button
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto gap-2.5 text-ink-950 font-bold shadow-md hover:shadow-lg"
                >
                  <Calendar className="w-5 h-5 text-ink-900" />
                  <span>{t("ctaBook")}</span>
                </Button>
              </Link>

              <Link href="/marriage-lawn" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto gap-2 border-gold-400 text-ink-800 hover:bg-gold-50"
                >
                  <span>{t("ctaExplore")}</span>
                  <ArrowRight className="w-4 h-4 text-gold-600" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Image Slot with PlaceholderImage (Requirement 4) */}
          <div className="lg:col-span-5">
            <PlaceholderImage
              label={hero.imagePlaceholderLabel}
              sublabel="Asha Celebration Venue Entrance"
              aspectRatio="aspect-[4/3] sm:aspect-[16/11]"
              className="shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { Link } from "@/i18n/routing";
import { getTranslations, getLocale } from "next-intl/server";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { PlaceholderImage } from "@/ui/PlaceholderImage";
import { ArrowRight, Check } from "lucide-react";
import { SITE_CONTENT, hasRealContent, isPlaceholder } from "@/data/site-content";

export async function VenuesGrid() {
  const tSec = await getTranslations("venuesSection");
  const locale = (await getLocale()) as "en" | "hi";
  const { venues } = SITE_CONTENT;

  const venueList = [venues.marriageLawn, venues.partyLawn, venues.hotel];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F2] text-ink-900 border-b border-gold-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-800 bg-gold-100 px-3 py-1 rounded-sm border border-gold-300/50">
            {tSec("badge")}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-3">
            {tSec("title")}
          </h2>
          <RoyalFlourish className="my-2.5 opacity-80" />
          <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
            {tSec("subtitle")}
          </p>
        </div>

        {/* 3-card Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {venueList.map((venue) => {
            const hasFeatures = venue.features[locale].length > 0;
            const hasTag = hasRealContent(venue.tag, locale);

            return (
              <Card
                key={venue.slug}
                className="flex flex-col justify-between group hover:-translate-y-0.5 transition-all duration-300 bg-white border border-[#E9DFCE]"
              >
                <div>
                  {/* Image slot with PlaceholderImage (Requirement 4) */}
                  <div className="p-3 pb-0">
                    <PlaceholderImage
                      label={venue.imagePlaceholderLabel}
                      sublabel={venue.name[locale]}
                      aspectRatio="aspect-[16/10]"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      {hasTag && (
                        <span className="text-[11px] uppercase tracking-wider text-gold-700 font-semibold block mb-1">
                          {venue.tag[locale]}
                        </span>
                      )}
                      <h3 className="font-heading text-xl font-bold text-ink-900">
                        {venue.name[locale]}
                      </h3>
                      <div className="text-xs text-crimson-700 font-bold mt-1">
                        {venue.priceNote[locale]}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                      {venue.description[locale]}
                    </p>

                    {/* Quick specs strip (only display if not TBD) */}
                    <div className="grid grid-cols-2 gap-2 py-2 border-y border-gold-200/50 text-xs text-ink-700">
                      <div>
                        <span className="text-[10px] uppercase text-ink-400 block font-semibold">
                          Capacity
                        </span>
                        <span className="font-medium">{venue.capacity[locale]}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-ink-400 block font-semibold">
                          Area / Size
                        </span>
                        <span className="font-medium">{venue.size[locale]}</span>
                      </div>
                    </div>

                    {/* Features checklist (only if real features exist per Rule 3) */}
                    {hasFeatures && (
                      <ul className="space-y-2 text-xs text-ink-700">
                        {venue.features[locale].map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="p-6 pt-0">
                  <Link href={`/${venue.slug}`} className="block w-full">
                    <Button
                      variant="outline"
                      className="w-full justify-between hover:bg-crimson-700 hover:text-white hover:border-crimson-700 transition-colors"
                    >
                      <span>View {venue.name[locale]} Details</span>
                      <ArrowRight className="w-4 h-4 text-gold-600 group-hover:text-white" />
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

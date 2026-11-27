"use client";

import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { BentoTile } from "@/components/ui/BentoTile";
import { venues, type Locale } from "@/content/site";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface VenuesBentoProps {
  locale: Locale;
  onOpenEnquiry?: (venueSlug: string) => void;
}

export function VenuesBento({ locale, onOpenEnquiry }: VenuesBentoProps) {
  const hi = locale === "hi";
  const marriageLawn = venues.find((v) => v.slug === "marriage-lawn") || venues[0];
  const partyLawn = venues.find((v) => v.slug === "party-lawn") || venues[1];
  const hotel = venues.find((v) => v.slug === "hotel") || venues[2];
  const { openRequest } = useRequestDialog();

  const triggerEnquiry = (venueSlug: string) => {
    if (onOpenEnquiry) {
      onOpenEnquiry(venueSlug);
    } else {
      const kind =
        venueSlug === "party-lawn"
          ? "party_lawn"
          : venueSlug === "hotel"
          ? "hotel"
          : "marriage_lawn";
      openRequest({ kind });
    }
  };

  return (
    <section id="venues" className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 sm:py-28" aria-label="Venues">
      {/* Section Header */}
      <div className="mb-12 max-w-2xl">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#b8893b]">
          <span className="h-px w-6 bg-[#b8893b]" />
          <span>{hi ? "हमारे तीन परिसर" : "Our Three Venues"}</span>
        </p>
        <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold text-ink leading-tight">
          {hi ? "हर उत्सव के लिए एक आदर्श स्थान" : "Crafted For Unforgettable Occasions"}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
          {hi
            ? "भव्य विवाह से लेकर निजी पारिवारिक समारोहों और आरामदायक आवास तक, तीनों परिसर एक ही पते पर जुड़े हुए हैं।"
            : "From grand wedding mandaps to intimate sangeet lawns and peaceful guest suites, seamlessly connected at one address."}
        </p>
      </div>

      {/* 12-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Marriage Lawn Tile (6 cols, tall) */}
        <div className="md:col-span-12 lg:col-span-6 min-h-[460px] lg:min-h-[580px]">
          <BentoTile
            className="h-full"
            eyebrow={marriageLawn.eyebrow[locale]}
            title={marriageLawn.name[locale]}
            description={marriageLawn.tagline[locale]}
            imageSrc="/images/venues/marriage-lawn.jpg"
            imageAlt={marriageLawn.name[locale]}
            onClickAction={() => triggerEnquiry(marriageLawn.slug)}
            actionLabel={`Enquire about ${marriageLawn.name[locale]}`}
          >
            <div className="mt-6 flex flex-wrap gap-2">
              {marriageLawn.features.map((f, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs text-white/90 backdrop-blur-md border border-white/10"
                >
                  <Check className="h-3 w-3 text-[#b8893b]" />
                  <span>{f[locale]}</span>
                </span>
              ))}
            </div>
          </BentoTile>
        </div>

        {/* Right Column Grouping (6 cols) */}
        <div className="md:col-span-12 lg:col-span-6 flex flex-col gap-4 sm:gap-5">
          {/* Party Lawn Tile (Medium) */}
          <div className="min-h-[300px] sm:min-h-[340px]">
            <BentoTile
              className="h-full"
              eyebrow={partyLawn.eyebrow[locale]}
              title={partyLawn.name[locale]}
              description={partyLawn.tagline[locale]}
              imageSrc="/images/venues/party-lawn.jpg"
              imageAlt={partyLawn.name[locale]}
              onClickAction={() => triggerEnquiry(partyLawn.slug)}
              actionLabel={`Enquire about ${partyLawn.name[locale]}`}
            >
              <div className="mt-4 flex flex-wrap gap-2">
                {partyLawn.features.map((f, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs text-white/90 backdrop-blur-md border border-white/10"
                  >
                    <Check className="h-3 w-3 text-[#b8893b]" />
                    <span>{f[locale]}</span>
                  </span>
                ))}
              </div>
            </BentoTile>
          </div>

          {/* Sub-grid: Hotel (6 cols) + Short Copy / Connected Info (6 cols) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 flex-1">
            {/* Hotel & Suites */}
            <div className="min-h-[220px]">
              <BentoTile
                className="h-full"
                eyebrow={hotel.eyebrow[locale]}
                title={hotel.name[locale]}
                description={hotel.tagline[locale]}
                imageSrc="/images/rooms/deluxe-suite-1.jpg"
                imageAlt={hotel.name[locale]}
                onClickAction={() => triggerEnquiry(hotel.slug)}
                actionLabel={`Enquire about ${hotel.name[locale]}`}
              />
            </div>

            {/* Seamless Connected Property Note */}
            <div className="min-h-[220px] rounded-[28px] border border-black/10 bg-[#f4efe8] p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#3e0c16]/10 text-[#3e0c16]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h4 className="font-serif text-lg font-semibold text-ink">
                  {hi ? "एकल समर्पित परिसर" : "One Seamless Address"}
                </h4>
                <p className="text-xs text-ink/75 leading-relaxed">
                  {hi
                    ? "तीनों स्थल एक साथ जुड़े हुए हैं। निजी पार्किंग और 24 घंटे पावर बैकअप शामिल है।"
                    : "Interconnected lawns with on-site guest suites, private vehicle parking and uninterrupted power."}
                </p>
              </div>

              <button
                onClick={() => triggerEnquiry("not-sure")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3e0c16] hover:underline pt-2"
              >
                <span>{hi ? "पैकेज पूछताछ करें" : "Enquire for joint booking"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

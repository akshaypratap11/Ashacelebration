"use client";
import { useState } from "react";
import { VenueHero } from "./VenueHero";
import { Features } from "./Features";
import { Gallery } from "./Gallery";
import { Packages } from "./Packages";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { EnquiryCard } from "./EnquiryCard";
import { Faq } from "./Faq";
import { TrustStrip } from "@/components/home/TrustStrip";
import type { Locale, Venue } from "@/data/site-content";

export function VenuePage({ v, locale }: { v: Venue; locale: Locale }) {
  const [date, setDate] = useState<string>();
  const hi = locale === "hi";
  return (
    <>
      <VenueHero v={v} locale={locale} />

      <section className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1fr_400px]">
        <div className="space-y-14">
          <Features v={v} locale={locale} />
          <div id="availability" className="scroll-mt-24">
            <h2 className="mb-5 font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">
              {hi ? "उपलब्धता देखें" : "Check availability"}
            </h2>
            <AvailabilityCalendar v={v} locale={locale} onPick={setDate} />
          </div>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <EnquiryCard v={v} locale={locale} date={date} />
        </div>
      </section>

      <Gallery v={v} locale={locale} />
      <Packages v={v} locale={locale} />
      <Faq v={v} locale={locale} />
      <TrustStrip locale={locale} />
    </>
  );
}

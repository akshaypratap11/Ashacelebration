"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { occasions, type Locale } from "@/content/site";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface OccasionsProps {
  locale: Locale;
  onOpenEnquiry?: (occasion?: string) => void;
}

export function Occasions({ locale, onOpenEnquiry }: OccasionsProps) {
  const [activeOccasion, setActiveOccasion] = useState(0);
  const [openMobileIndex, setOpenMobileIndex] = useState<number | null>(0);
  const hi = locale === "hi";
  const current = occasions[activeOccasion] || occasions[0];
  const { openRequest } = useRequestDialog();

  const triggerEnquiry = (occasionName?: string, idealVenue?: string) => {
    if (onOpenEnquiry) {
      onOpenEnquiry(occasionName);
    } else {
      const kind = idealVenue?.includes("Party")
        ? "party_lawn"
        : idealVenue?.includes("Hotel")
        ? "hotel"
        : "marriage_lawn";
      openRequest({ kind, eventType: occasionName });
    }
  };

  return (
    <section id="occasions" className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 sm:py-28" aria-label="Celebration Occasions">
      {/* Section Header */}
      <div className="mb-12 max-w-2xl">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#b8893b]">
          <span className="h-px w-6 bg-[#b8893b]" />
          <span>{hi ? "आयोजित होने वाले समारोह" : "Occasions Handled"}</span>
        </p>
        <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold text-ink leading-tight">
          {hi ? "हर विशेष अवसर के लिए अनुकूल व्यवस्था" : "Tailored For Every Landmark Event"}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
          {hi
            ? "परंपरागत वैवाहिक रस्मों से लेकर जन्मदिन और कॉर्पोरेट आयोजनों तक, प्रत्येक आयोजन के स्वरूप अनुसार स्थान।"
            : "Explore our versatile setups whether you are hosting grand wedding rituals, an intimate anniversary, or an executive conference."}
        </p>
      </div>

      {/* Desktop Split View */}
      <div className="hidden lg:grid grid-cols-12 gap-8 items-center rounded-[28px] border border-black/10 bg-white p-8 sm:p-10">
        {/* Left: Occasions List */}
        <div className="col-span-5 space-y-2">
          {occasions.map((occ, idx) => (
            <button
              key={occ.id}
              onClick={() => setActiveOccasion(idx)}
              className={`w-full text-left p-4 rounded-2xl transition flex items-center justify-between ${
                activeOccasion === idx
                  ? "bg-[#FAF5EC] border border-black/10 text-ink"
                  : "text-ink/70 hover:bg-[#FAF5EC]/50 hover:text-ink"
              }`}
            >
              <div>
                <h3 className={`font-serif text-lg font-semibold ${activeOccasion === idx ? "text-[#3e0c16]" : ""}`}>
                  {occ.name[locale]}
                </h3>
                <span className="text-xs text-ink/60 font-medium">
                  {occ.idealVenue[locale]}
                </span>
              </div>
              <ArrowUpRight
                className={`h-4 w-4 transition-transform ${
                  activeOccasion === idx ? "rotate-45 text-[#3e0c16]" : "opacity-40"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Right: Selected Occasion Detail & Visual */}
        <div className="col-span-7 rounded-[24px] border border-black/10 bg-[#FAF5EC] p-8 flex flex-col justify-between h-[460px]">
          <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-white">
            <Image
              src={current.image}
              alt={current.name[locale]}
              fill
              className="object-cover transition-opacity duration-300"
              sizes="(max-width: 1200px) 50vw, 600px"
            />
          </div>

          <div className="mt-6 space-y-3">
            <span className="rounded-full bg-[#3e0c16]/10 px-3 py-1 text-xs font-semibold text-[#3e0c16]">
              {current.idealVenue[locale]}
            </span>
            <h3 className="font-serif text-2xl font-semibold text-ink">
              {current.name[locale]}
            </h3>
            <p className="text-sm text-ink/80 leading-relaxed font-light">
              {current.description[locale]}
            </p>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => triggerEnquiry(current.name.en, current.idealVenue.en)}
              className="rounded-full bg-[#3e0c16] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5B1220] flex items-center gap-2"
            >
              <span>{hi ? "इस समारोह की पूछताछ करें" : "Enquire for this event"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Accordion */}
      <div className="divide-y divide-black/10 rounded-[24px] border border-black/10 bg-white lg:hidden overflow-hidden">
        {occasions.map((occ, idx) => {
          const isOpen = openMobileIndex === idx;
          return (
            <div key={occ.id} className="p-4 sm:p-5">
              <button
                onClick={() => setOpenMobileIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between text-left"
                aria-expanded={isOpen}
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink">{occ.name[locale]}</h3>
                  <span className="text-xs text-ink/60">{occ.idealVenue[locale]}</span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-ink/60 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="mt-4 pt-4 border-t border-black/5 space-y-3 animate-in fade-in duration-200">
                  <p className="text-xs text-ink/80 leading-relaxed">{occ.description[locale]}</p>
                  <button
                    onClick={() => triggerEnquiry(occ.name.en, occ.idealVenue.en)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3e0c16] hover:underline"
                  >
                    <span>{hi ? "पूछताछ शुरू करें" : "Send enquiry"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

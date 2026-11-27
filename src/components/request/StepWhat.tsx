// src/components/request/StepWhat.tsx
"use client";

import React from "react";
import { Check } from "lucide-react";
import type { Locale } from "@/data/site-content";
import type { RequestKind } from "./types";

interface StepWhatProps {
  locale: Locale;
  selectedKind: RequestKind;
  onSelectKind: (kind: RequestKind) => void;
  onNext: () => void;
}

const VENUE_OPTIONS: Array<{
  kind: RequestKind;
  title: { en: string; hi: string };
  tagline: { en: string; hi: string };
  badge: { en: string; hi: string };
}> = [
  {
    kind: "marriage_lawn",
    title: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    tagline: {
      en: "Sprawling grounds for weddings, mandaps, receptions & grand banquets.",
      hi: "विवाह, भव्य मंडप, रिसेप्शन और बड़े मांगलिक आयोजनों के लिए विशाल हरा-भरा लॉन।",
    },
    badge: { en: "Grand Celebrations", hi: "भव्य विवाह" },
  },
  {
    kind: "party_lawn",
    title: { en: "Party Lawn", hi: "पार्टी लॉन" },
    tagline: {
      en: "Intimate landscaped setting for sangeet, birthdays, anniversaries & cocktail parties.",
      hi: "संगीत संध्या, जन्मदिन, सालगिरह और पारिवारिक उत्सवों के लिए सुंदर लॉन।",
    },
    badge: { en: "Intimate Occasions", hi: "विशेष उत्सव" },
  },
  {
    kind: "hotel",
    title: { en: "Hotel & Guest Suites", hi: "होटल व कमरे" },
    tagline: {
      en: "Air-conditioned rooms on-premises for wedding parties and traveling guests.",
      hi: "विवाह में पधारे परिजनों और मेहमानों के लिए आयोजन स्थल पर ही आरामदायक कमरे।",
    },
    badge: { en: "On-Premises Stay", hi: "सुखद आवास" },
  },
];

export function StepWhat({ locale, selectedKind, onSelectKind, onNext }: StepWhatProps) {
  const isHi = locale === "hi";

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8893b]">
          {isHi ? "चरण 1: परिसर का चयन" : "Step 1: Choose Your Space"}
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
          {isHi ? "आप किस परिसर के लिए अनुरोध करना चाहते हैं?" : "Which space would you like to request?"}
        </h3>
        <p className="text-sm text-ink/70 mt-1">
          {isHi
            ? "अपनी आवश्यकता के अनुसार परिसर चुनें। बाद में आप अन्य सेवाएं भी जोड़ सकते हैं।"
            : "Select the primary space for your celebration or stay."}
        </p>
      </div>

      <div className="grid gap-3 sm:gap-4" role="radiogroup" aria-label="Select venue space">
        {VENUE_OPTIONS.map((option) => {
          const isSelected = selectedKind === option.kind;

          return (
            <div
              key={option.kind}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onClick={() => onSelectKind(option.kind)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectKind(option.kind);
                }
              }}
              className={`group relative cursor-pointer rounded-2xl border p-5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#3e0c16] ${
                isSelected
                  ? "border-[#3e0c16] bg-[#3e0c16]/5 ring-1 ring-[#3e0c16]"
                  : "border-black/10 bg-white hover:border-black/25 hover:bg-[#FAF5EC]/40"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-block rounded-full bg-[#FAF5EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#b8893b] border border-[#b8893b]/20">
                      {option.badge[locale]}
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-semibold text-ink">
                    {option.title[locale]}
                  </h4>
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                    {option.tagline[locale]}
                  </p>
                </div>

                <div
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition ${
                    isSelected
                      ? "border-[#3e0c16] bg-[#3e0c16] text-white"
                      : "border-black/20 bg-white group-hover:border-black/40"
                  }`}
                >
                  {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-[#3e0c16] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16]"
        >
          {isHi ? "आगे बढ़ें (विवरण भरें)" : "Continue to Details"}
        </button>
      </div>
    </div>
  );
}

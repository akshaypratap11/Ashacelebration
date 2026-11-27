"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { experienceMoments, type Locale } from "@/content/site";

interface ExperienceProps {
  locale: Locale;
  onOpenEnquiry: () => void;
}

export function Experience({ locale, onOpenEnquiry }: ExperienceProps) {
  const [activeStep, setActiveStep] = useState(0);
  const hi = locale === "hi";
  const currentMoment = experienceMoments[activeStep] || experienceMoments[0];

  // Preload all moment images immediately so tab switching is instantaneous
  useEffect(() => {
    experienceMoments.forEach((m) => {
      const img = new window.Image();
      img.src = m.image;
    });
  }, []);

  return (
    <section id="experience" className="bg-[#f4efe8] py-20 sm:py-28" aria-label="Celebration Experience">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#b8893b]">
            <span className="h-px w-6 bg-[#b8893b]" />
            <span>{hi ? "उत्सव की यात्रा" : "The Experience"}</span>
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold text-ink leading-tight">
            {hi ? "स्मृतियों में सदा के लिए संजोए पल" : "A Story of Celebration, Unfolded"}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
            {hi
              ? "बारात के शाही स्वागत से लेकर पवित्र फेरों, स्वादिष्ट भोजन और आरामदायक रात्रि विश्राम तक—प्रत्येक क्षण की सहज व्यवस्था।"
              : "From the grand entrance of the baraat to sacred rituals, starlit dining, and restful suites—every moment flows seamlessly."}
          </p>
        </div>

        {/* Desktop Interactive Experience View */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-center rounded-[28px] border border-black/10 bg-white p-8 sm:p-10">
          {/* Left: 5-Moment Navigation Rail & Caption */}
          <div className="col-span-5 flex flex-col justify-between h-[480px]">
            {/* Progress Ticks & Moment List */}
            <div className="space-y-4">
              {experienceMoments.map((m, idx) => (
                <button
                  key={m.id}
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => {
                    // Pre-warm step on hover for zero-lag response
                    const img = new window.Image();
                    img.src = m.image;
                  }}
                  className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 flex items-center justify-between ${
                    activeStep === idx
                      ? "bg-[#3e0c16] text-white shadow-sm"
                      : "bg-[#FAF5EC]/60 text-ink/80 hover:bg-[#FAF5EC]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold opacity-70">{m.step}</span>
                    <span className="font-serif text-lg font-medium">{m.title[locale]}</span>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      activeStep === idx ? "bg-[#b8893b]" : "bg-black/20"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Current Moment Active Caption */}
            <div className="border-t border-black/10 pt-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#b8893b]">
                {currentMoment.step} · {currentMoment.title[locale]}
              </span>
              <p className="mt-2 text-sm text-ink/80 leading-relaxed font-light">
                {currentMoment.caption[locale]}
              </p>
            </div>
          </div>

          {/* Right: Large Featured Visual with Instant Crossfade (All images mounted & preloaded) */}
          <div className="col-span-7 relative h-[480px] overflow-hidden rounded-[20px] bg-[#FAF5EC]">
            {experienceMoments.map((m, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={m.id}
                  className={`absolute inset-0 transition-opacity duration-300 ease-in-out ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={m.image}
                    alt={m.title[locale]}
                    fill
                    priority={idx < 2}
                    className="object-cover"
                    sizes="(max-width: 1200px) 50vw, 700px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                    <h3 className="font-serif text-2xl font-semibold">{m.title[locale]}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Stacked Cards (Zero scroll-jacking) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {experienceMoments.map((m, idx) => (
            <div
              key={m.id}
              className="overflow-hidden rounded-[24px] border border-black/10 bg-white flex flex-col justify-between"
            >
              <div className="relative h-48 w-full bg-[#FAF5EC]">
                <Image
                  src={m.image}
                  alt={m.title[locale]}
                  fill
                  priority={idx === 0}
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-sm">
                  {m.step}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold text-ink">{m.title[locale]}</h3>
                <p className="mt-2 text-xs text-ink/75 leading-relaxed">{m.caption[locale]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


"use client";

import Image from "next/image";
import { ArrowDown, Calendar, Users, Sparkles } from "lucide-react";
import { hero, site, type Locale } from "@/content/site";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface HeroProps {
  locale: Locale;
  onOpenEnquiry?: () => void;
}

export function Hero({ locale, onOpenEnquiry }: HeroProps) {
  const hi = locale === "hi";
  const { openRequest } = useRequestDialog();

  const triggerEnquiry = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry();
    } else {
      openRequest();
    }
  };

  return (
    <section className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#2A2320] text-white">
      {/* Background Media with flat tonal wash */}
      <div className="absolute inset-0 z-0">
        {site.heroVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={site.heroPoster}
            className="h-full w-full object-cover opacity-45"
          >
            <source src={site.heroVideo} type="video/mp4" />
          </video>
        ) : (
          <div className="relative h-full w-full">
            <Image
              src="/images/hero-venue.jpg"
              alt="Asha Celebration Grounds"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40 transition-transform duration-1000 scale-105"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A2320] via-black/40 to-black/30" />
      </div>

      {/* Spacer for floating navbar */}
      <div className="h-24 sm:h-28" />

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-12 md:py-20 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#b8893b]" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/90">
              {hero.eyebrow[locale]}
            </span>
          </div>

          {/* Large Serif Headline with Italic Accent */}
          <h1 className="font-serif text-[clamp(2.5rem,6.5vw,5.5rem)] font-normal leading-[1.08] tracking-tight text-white">
            {hero.titlePrefix[locale]}{" "}
            <span className="font-serif italic font-normal text-[#EFE0BE] decoration-clone">
              {hero.titleAccent[locale]}
            </span>{" "}
            {hero.titleSuffix[locale]}
          </h1>

          {/* Subline Sentence */}
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/80 font-light">
            {hero.sub[locale]}
          </p>

          {/* Dual Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={triggerEnquiry}
              className="rounded-full bg-[#b8893b] px-8 py-4 text-sm font-semibold tracking-wide text-white transition duration-300 hover:bg-[#a6792f] focus:ring-2 focus:ring-white"
            >
              {hero.primaryCta[locale]}
            </button>

            <a
              href="#venues"
              className="rounded-full border border-white/30 bg-white/5 px-8 py-4 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition duration-300 hover:bg-white hover:text-[#2A2320]"
            >
              {hero.secondaryCta[locale]}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Facts Strip (Only rendered if genuine data exists) */}
      <div className="relative z-10 border-t border-white/10 bg-black/25 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 py-4 text-xs text-white/70">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#b8893b]" />
              <span>{hi ? "विवाह लॉन · पार्टी लॉन · होटल" : "Marriage Lawn · Party Lawn · Hotel"}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Users className="h-4 w-4 text-[#b8893b]" />
              <span>{hi ? "एक ही सुसज्जित परिसर" : "All At One Address"}</span>
            </div>
          </div>

          <a
            href="#venues"
            className="flex items-center gap-1.5 text-white/80 transition hover:text-white"
          >
            <span>{hi ? "नीचे देखें" : "Scroll to explore"}</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

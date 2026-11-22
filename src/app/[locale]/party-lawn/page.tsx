import React from "react";
import { Link } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { Calendar, Phone, ArrowLeft } from "lucide-react";
import { worlds, site, pick, isPlaceholder, type Locale } from "@/data/site-content";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PartyLawnPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const currentLocale = locale as Locale;
  const isHi = currentLocale === "hi";

  const world = worlds.find((w) => w.slug === "party-lawn") || worlds[1];
  const hasPhone = !isPlaceholder(site.phone);

  return (
    <div className="bg-ivory text-ink pt-28 sm:pt-36 pb-24">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back navigation */}
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-gold hover:text-maroon transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isHi ? "वापस मुख्य पृष्ठ" : "Back to All Sanctuaries"}</span>
          </Link>
        </Reveal>

        {/* Hero Showcase with Large Editorial Imagery */}
        <Reveal delay={0.1}>
          <div className="relative">
            <PlaceholderImage
              label={pick(world.title, currentLocale)}
              sublabel={isHi ? "संगीत, मेहंदी एवं कॉकटेल संध्या" : "Sangeet, Mehendi & Intimate Celebrations"}
              aspectRatio="aspect-[16/9] sm:aspect-[21/9]"
              className="shadow-sm"
            />
          </div>
        </Reveal>

        {/* Title & Eyebrow */}
        <Reveal delay={0.2}>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block">
              {site.name} · {isHi ? "स्थल 02" : "Sanctuary 02"}
            </span>
            <h1 className="text-h1 font-heading font-normal tracking-tight text-ink">
              {pick(world.title, currentLocale)}
            </h1>
            <GoldDivider className="my-3 opacity-60" />
          </div>
        </Reveal>

        {/* 2-Column Content & Reservation Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
          {/* Left Column: Narrative (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <Reveal delay={0.25}>
              <div className="border border-gold/25 bg-ivory-dark/30 rounded-[2px] p-6 sm:p-10 space-y-5">
                <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block">
                  {isHi ? "विस्तृत विवरण" : "The Atmosphere"}
                </span>
                <h2 className="text-h3 font-heading font-normal text-ink">
                  {isHi ? "सुंदर रोशनी और प्राकृतिक वातावरण" : "Warm Open-Air Celebrations"}
                </h2>
                <p className="text-body font-light text-ink/75 leading-relaxed">
                  {pick(world.text, currentLocale)}
                </p>
              </div>
            </Reveal>

            {/* Photo Preview Placeholders */}
            <Reveal delay={0.3}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <PlaceholderImage
                  label={isHi ? "संध्या रोशनी एवं सज्जा" : "Evening Lighting Setup"}
                  sublabel="Asha Celebration"
                  aspectRatio="aspect-[16/10]"
                />
                <PlaceholderImage
                  label={isHi ? "भोजन एवं सिटिंग व्यवस्था" : "Dining & Seating Layout"}
                  sublabel="Asha Celebration"
                  aspectRatio="aspect-[16/10]"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Column: Reservation Card (4 cols) */}
          <div className="lg:col-span-4">
            <Reveal delay={0.35}>
              <div className="border border-gold/40 bg-ivory-dark/50 rounded-[2px] p-6 sm:p-8 space-y-6 sticky top-28 shadow-sm">
                <div className="space-y-1">
                  <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block">
                    {isHi ? "आरक्षण परामर्श" : "Reservations"}
                  </span>
                  <h3 className="text-h3 font-heading font-normal text-ink">
                    {pick(world.title, currentLocale)}
                  </h3>
                  <p className="text-xs text-ink/70 font-light mt-1">
                    {isHi
                      ? "संगीत, रिसेप्शन एवं पारिवारिक समारोहों के लिए आरक्षण उपलब्ध।"
                      : "Ideal for pre-wedding functions, receptions, and cocktail evenings."}
                  </p>
                </div>

                <GoldDivider className="opacity-60" />

                <div className="space-y-3">
                  <Link href="/booking?venue=party-lawn" className="block w-full">
                    <Button variant="primary" size="lg" className="w-full justify-center gap-2">
                      <Calendar className="w-4 h-4 text-gold-light" />
                      <span>{isHi ? "तारीख देखें और बुक करें" : "Check Dates & Reserve"}</span>
                    </Button>
                  </Link>

                  {hasPhone && (
                    <a href={`tel:${site.phone}`} className="block w-full">
                      <Button variant="outline" size="default" className="w-full justify-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-maroon" />
                        <span>{isHi ? "सीधे संपर्क करें" : "Direct Phone Inquiry"}</span>
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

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

export default async function HotelPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const currentLocale = locale as Locale;
  const isHi = currentLocale === "hi";

  const world = worlds.find((w) => w.slug === "hotel") || worlds[2];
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
              sublabel={isHi ? "अतिथियों एवं परिवार के लिए आवास" : "Guest Suites & Family Accommodations"}
              aspectRatio="aspect-[16/9] sm:aspect-[21/9]"
              className="shadow-sm"
            />
          </div>
        </Reveal>

        {/* Title & Eyebrow */}
        <Reveal delay={0.2}>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block">
              {site.name} · {isHi ? "स्थल 03" : "Sanctuary 03"}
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
                  {isHi ? "सुविधाएं और आतिथ्य" : "Hospitality & Suites"}
                </span>
                <h2 className="text-h3 font-heading font-normal text-ink">
                  {isHi ? "विवाह स्थल पर ही आरामदायक आवास" : "Comfortable Stays Right on the Venue Grounds"}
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
                  label={isHi ? "गेस्ट सुइट कक्ष" : "Guest Suite Interior"}
                  sublabel="Asha Celebration"
                  aspectRatio="aspect-[16/10]"
                />
                <PlaceholderImage
                  label={isHi ? "होटल लॉबी व लाउंज" : "Lobby & Reception Lounge"}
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
                    {isHi ? "कमरे का आरक्षण" : "Room Inquiries"}
                  </span>
                  <h3 className="text-h3 font-heading font-normal text-ink">
                    {pick(world.title, currentLocale)}
                  </h3>
                  <p className="text-xs text-ink/70 font-light mt-1">
                    {isHi
                      ? "कमरों का आवंटन विवाह या समारोह पैकेज के साथ किया जा सकता है।"
                      : "Guest suites can be booked alongside marriage lawn or party lawn celebrations."}
                  </p>
                </div>

                <GoldDivider className="opacity-60" />

                <div className="space-y-3">
                  <Link href="/contact" className="block w-full">
                    <Button variant="primary" size="lg" className="w-full justify-center gap-2">
                      <Calendar className="w-4 h-4 text-gold-light" />
                      <span>{isHi ? "कमरों की पूछताछ करें" : "Inquire About Rooms"}</span>
                    </Button>
                  </Link>

                  {hasPhone && (
                    <a href={`tel:${site.phone}`} className="block w-full">
                      <Button variant="outline" size="default" className="w-full justify-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-maroon" />
                        <span>{isHi ? "सीधे संपर्क करें" : "Call Front Desk"}</span>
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

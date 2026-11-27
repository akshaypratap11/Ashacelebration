import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { Calendar, Phone, ArrowLeft, Bed, Check } from "lucide-react";
import { worlds, site, rooms, pick, isPlaceholder, type Locale } from "@/data/site-content";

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
          <div className="relative h-[340px] sm:h-[460px] lg:h-[520px] w-full overflow-hidden rounded-[20px] border border-gold/30 bg-ivory-dark/40 shadow-sm">
            <Image
              src="/images/rooms/deluxe-suite-1.jpg"
              alt={pick(world.title, currentLocale)}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-white max-w-xl">
              <span className="text-eyebrow font-medium text-gold-light uppercase tracking-[0.22em] block mb-1">
                {isHi ? "अतिथियों एवं परिवार के लिए आवास" : "Guest Suites & Family Accommodations"}
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-normal tracking-tight text-white drop-shadow-sm">
                {pick(world.title, currentLocale)}
              </h2>
            </div>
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

            {/* Real Hotel Rooms & Photo Showcase */}
            <Reveal delay={0.3}>
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {rooms.map((room) => (
                    <div
                      key={room.slug}
                      className="rounded-2xl border border-gold/30 bg-white overflow-hidden p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-48 w-full overflow-hidden rounded-xl bg-ivory-dark/30 mb-4">
                          <Image
                            src={room.image}
                            alt={pick(room.name, currentLocale)}
                            fill
                            sizes="(max-width: 640px) 100vw, 350px"
                            className="object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <span className="absolute top-2.5 left-2.5 rounded-full bg-maroon/90 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            {pick(room.tag, currentLocale)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-ink/70 mb-1">
                          <Bed className="w-3.5 h-3.5 text-gold" />
                          <span>{pick(room.bedType, currentLocale)}</span>
                        </div>
                        <h4 className="font-heading text-lg font-semibold text-ink">
                          {pick(room.name, currentLocale)}
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {room.amenities.map((a, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1 text-[11px] bg-ivory px-2.5 py-1 rounded-full border border-black/5 text-ink/80"
                            >
                              <Check className="w-3 h-3 text-gold" />
                              <span>{pick(a, currentLocale)}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Additional Ambience Gallery Showcase */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="relative h-36 rounded-xl overflow-hidden border border-black/10">
                    <Image
                      src="/images/rooms/deluxe-suite-2.webp"
                      alt={isHi ? "डीलक्स कक्ष आंतरिक दृश्य" : "Deluxe Room Interior"}
                      fill
                      sizes="(max-width: 640px) 50vw, 250px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-36 rounded-xl overflow-hidden border border-black/10">
                    <Image
                      src="/images/rooms/hotel-interior.avif"
                      alt={isHi ? "होटल लाउंज व आंतरिक सज्जा" : "Hotel Lounge & Decor"}
                      fill
                      sizes="(max-width: 640px) 50vw, 250px"
                      className="object-cover"
                    />
                  </div>
                </div>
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
                    <a href={`tel:+91${site.phone.replace(/\D/g, "")}`} className="block w-full">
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

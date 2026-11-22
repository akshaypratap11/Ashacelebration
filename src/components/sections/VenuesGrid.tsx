import React from "react";
import { Link } from "@/i18n/routing";
import { getLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { worlds, pick, type Locale } from "@/data/site-content";
import { ArrowRight } from "lucide-react";

export async function VenuesGrid() {
  const currentLocale = (await getLocale()) as Locale;
  const isHi = currentLocale === "hi";

  const [marriageLawn, partyLawn, hotel] = worlds;

  return (
    <section className="py-20 sm:py-32 bg-ivory text-ink border-b border-gold/20">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* Section Heading */}
        <Reveal>
          <SectionHeading
            eyebrow={isHi ? "स्थल एवं अनुभव" : "The Sanctuaries"}
            title={isHi ? "हर उत्सव के लिए" : "A Sanctuary For Every"}
            italicAccent={isHi ? "एक भव्य स्थल" : "Celebration"}
            intro={
              isHi
                ? "विवाह लॉन, पार्टी लॉन और होटल — एक ही परिसर में आयोजित आपकी हर रस्म और उत्सव के लिए।"
                : "A marriage lawn, a party lawn, and guest hotel rooms — seamlessly integrated at one distinguished address."
            }
            align="center"
          />
        </Reveal>

        {/* Feature 1: Grand Marriage Lawn (Heroic Asymmetric Showcase) */}
        {marriageLawn && (
          <Reveal delay={0.15}>
            <div className="border border-gold/25 bg-ivory-dark/30 rounded-[2px] p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <PlaceholderImage
                    label={pick(marriageLawn.title, currentLocale)}
                    sublabel={isHi ? "भव्य विवाह समारोह और मंडप" : "Grand Wedding & Mandap Pavilion"}
                    aspectRatio="aspect-[16/10] sm:aspect-[16/9]"
                    className="shadow-sm"
                  />
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="space-y-2">
                    <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em]">
                      {isHi ? "मुख्य स्थल 01" : "Sanctuary 01"}
                    </span>
                    <h3 className="text-h2 font-heading font-normal tracking-tight text-ink">
                      {pick(marriageLawn.title, currentLocale)}
                    </h3>
                  </div>

                  <GoldDivider className="justify-start opacity-60" />

                  <p className="text-body font-light text-ink/75 leading-relaxed">
                    {pick(marriageLawn.text, currentLocale)}
                  </p>

                  <div className="pt-2">
                    <Link href={`/${marriageLawn.slug}`}>
                      <Button variant="primary" size="default" className="gap-2">
                        <span>{isHi ? "लॉन विवरण देखें" : "Explore Marriage Lawn"}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gold-light" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Features 2 & 3: Party Lawn & Hotel (Asymmetric Paired Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Party Lawn */}
          {partyLawn && (
            <Reveal delay={0.2}>
              <div className="border border-gold/25 bg-ivory-dark/30 rounded-[2px] p-6 sm:p-8 flex flex-col justify-between h-full group hover:border-gold/50 transition-colors">
                <div className="space-y-6">
                  <PlaceholderImage
                    label={pick(partyLawn.title, currentLocale)}
                    sublabel={isHi ? "हल्दी, मेहंदी एवं कॉकटेल समारोह" : "Sangeet, Cocktail & Intimate Gatherings"}
                    aspectRatio="aspect-[16/10]"
                  />

                  <div className="space-y-2.5">
                    <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em]">
                      {isHi ? "स्थल 02" : "Sanctuary 02"}
                    </span>
                    <h3 className="text-h3 font-heading font-normal tracking-tight text-ink">
                      {pick(partyLawn.title, currentLocale)}
                    </h3>
                    <p className="text-small font-light text-ink/75 leading-relaxed">
                      {pick(partyLawn.text, currentLocale)}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gold/15 mt-6">
                  <Link href={`/${partyLawn.slug}`} className="inline-block w-full">
                    <Button variant="outline" size="default" className="w-full justify-between">
                      <span>{isHi ? "पार्टी लॉन देखें" : "Explore Party Lawn"}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Reveal>
          )}

          {/* Hotel & Guest Rooms */}
          {hotel && (
            <Reveal delay={0.25}>
              <div className="border border-gold/25 bg-ivory-dark/30 rounded-[2px] p-6 sm:p-8 flex flex-col justify-between h-full group hover:border-gold/50 transition-colors">
                <div className="space-y-6">
                  <PlaceholderImage
                    label={pick(hotel.title, currentLocale)}
                    sublabel={isHi ? "अतिथियों के लिए सुविधाजनक आवास" : "On-site Guest Suites & Family Stay"}
                    aspectRatio="aspect-[16/10]"
                  />

                  <div className="space-y-2.5">
                    <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em]">
                      {isHi ? "स्थल 03" : "Sanctuary 03"}
                    </span>
                    <h3 className="text-h3 font-heading font-normal tracking-tight text-ink">
                      {pick(hotel.title, currentLocale)}
                    </h3>
                    <p className="text-small font-light text-ink/75 leading-relaxed">
                      {pick(hotel.text, currentLocale)}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gold/15 mt-6">
                  <Link href={`/${hotel.slug}`} className="inline-block w-full">
                    <Button variant="outline" size="default" className="w-full justify-between">
                      <span>{isHi ? "होटल और कमरे देखें" : "Explore Hotel & Rooms"}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

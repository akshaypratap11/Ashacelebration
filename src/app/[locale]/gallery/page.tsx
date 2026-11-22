import React from "react";
import { Link } from "@/i18n/routing";
import { setRequestLocale, getLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { moments, pick, type Locale } from "@/data/site-content";
import { Calendar, ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function GalleryPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const currentLocale = (await getLocale()) as Locale;
  const isHi = currentLocale === "hi";

  return (
    <div className="bg-ivory text-ink pt-28 sm:pt-36 pb-24">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Link */}
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-gold hover:text-maroon transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isHi ? "वापस मुख्य पृष्ठ" : "Back to Home"}</span>
          </Link>
        </Reveal>

        {/* Section Heading */}
        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow={isHi ? "दृश्य संस्मरण" : "Celebration Archive"}
            title={isHi ? "समारोह के" : "Visual Moments of"}
            italicAccent={isHi ? "सुंदर पल" : "Splendor"}
            intro={
              isHi
                ? "आशा सेलिब्रेशन के विभिन्न स्थलों और आयोजनों की एक सुरुचिपूर्ण झलक।"
                : "A visual preview of marriage lawn mandaps, party lawn evenings, dining setups and guest suites."
            }
            align="center"
          />
        </Reveal>

        {/* Placeholders Grid (Requirement 4: Ivory bg, thin gold border, subtle corner ornaments) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-4">
          {moments.map((moment, idx) => (
            <Reveal key={idx} delay={0.1 * (idx + 1)}>
              <div className="border border-gold/25 bg-ivory-dark/20 p-3 rounded-[2px] group hover:border-gold/50 transition-colors">
                <PlaceholderImage
                  label={pick(moment.label, currentLocale)}
                  sublabel="Asha Celebration"
                  aspectRatio="aspect-[16/11]"
                />
                <div className="pt-3 pb-1 px-1 flex items-center justify-between">
                  <span className="font-heading text-base text-ink font-normal">
                    {pick(moment.label, currentLocale)}
                  </span>
                  <span className="text-[10px] text-gold uppercase tracking-widest font-medium">
                    0{idx + 1}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Date Reservation Call to Action */}
        <Reveal delay={0.3}>
          <div className="text-center pt-8">
            <Link href="/booking">
              <Button variant="primary" size="lg" className="gap-2">
                <Calendar className="w-4 h-4 text-gold-light" />
                <span>{isHi ? "अपनी शुभ तिथि जांचें" : "Check Date Availability"}</span>
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

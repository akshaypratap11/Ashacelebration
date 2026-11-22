import React from "react";
import { Link } from "@/i18n/routing";
import { getLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { moments, pick, type Locale } from "@/data/site-content";
import { Calendar } from "lucide-react";

export async function GallerySection() {
  const currentLocale = (await getLocale()) as Locale;
  const isHi = currentLocale === "hi";

  if (!moments || moments.length === 0) {
    return null;
  }

  return (
    <section className="py-20 sm:py-32 bg-ivory text-ink border-b border-gold/20">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Editorial Heading */}
        <Reveal>
          <SectionHeading
            eyebrow={isHi ? "दृश्य संस्मरण" : "Celebration Moments"}
            title={isHi ? "विवाह उत्सव के" : "Memories Crafted With"}
            italicAccent={isHi ? "सुंदर पल" : "Royal Splendor"}
            intro={
              isHi
                ? "मंडप से बारात और सुरुचिपूर्ण सजावट तक, हर क्षण की एक झलक।"
                : "From royal mandap settings to grand baraat entries and timeless dining setups."
            }
            align="center"
          />
        </Reveal>

        {/* Moments Strip / Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {moments.map((moment, idx) => (
            <Reveal key={idx} delay={0.1 * (idx + 1)}>
              <div className="border border-gold/25 bg-ivory-dark/20 p-2.5 rounded-[2px] group hover:border-gold/50 transition-colors">
                <PlaceholderImage
                  label={pick(moment.label, currentLocale)}
                  sublabel="Asha Celebration"
                  aspectRatio="aspect-[16/11]"
                />
                <div className="pt-3 pb-1 px-1 flex items-center justify-between">
                  <span className="font-heading text-sm text-ink font-normal">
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

        {/* Bottom CTA */}
        <Reveal delay={0.3}>
          <div className="text-center pt-4">
            <Link href="/booking">
              <Button variant="primary" size="lg" className="gap-2">
                <Calendar className="w-4 h-4 text-gold-light" />
                <span>{isHi ? "अपनी तारीख सुरक्षित करें" : "Reserve Your Date"}</span>
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

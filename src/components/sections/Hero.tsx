import React from "react";
import { Link } from "@/i18n/routing";
import { getLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { hero, site, pick, type Locale } from "@/data/site-content";
import { Calendar, ArrowRight } from "lucide-react";

export async function Hero() {
  const currentLocale = (await getLocale()) as Locale;
  const isHi = currentLocale === "hi";

  const eyebrowText = pick(hero.eyebrow, currentLocale);
  const titleBefore = pick(hero.titleBefore, currentLocale);
  const titleAccent = pick(hero.titleAccent, currentLocale);
  const titleAfter = pick(hero.titleAfter, currentLocale);
  const subText = pick(hero.sub, currentLocale);

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden bg-ivory text-ink border-b border-gold/20">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Proposition (7 cols) */}
          <div className="lg:col-span-7 space-y-7">
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2">
                <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] select-none">
                  {eyebrowText}
                </span>
                <span className="w-8 h-[1px] bg-gold/50" />
              </div>
            </Reveal>

            {/* Main Fluid Heading */}
            <Reveal delay={0.2}>
              <h1 className="text-display font-heading font-normal tracking-tight text-ink leading-[1.08]">
                <span>{titleBefore} </span>
                <span className="italic font-normal text-gold font-heading">
                  {titleAccent}{" "}
                </span>
                <span>{titleAfter}</span>
              </h1>
            </Reveal>

            {/* Subtitle */}
            <Reveal delay={0.3}>
              <p className="text-body font-light text-ink/75 leading-relaxed max-w-xl">
                {subText}
              </p>
            </Reveal>

            {/* Actions: Primary CTA + Secondary Link */}
            <Reveal delay={0.4}>
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <Link href="/booking" className="w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto gap-2.5 shadow-sm"
                  >
                    <Calendar className="w-4 h-4 text-gold-light" />
                    <span>{isHi ? "तारीख देखें और बुक करें" : "Check Auspicious Dates"}</span>
                  </Button>
                </Link>

                <Link href="/marriage-lawn" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto gap-2"
                  >
                    <span>{isHi ? "स्थल देखें" : "Explore Sanctuaries"}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold" />
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Large Editorial Imagery (5 cols) */}
          <div className="lg:col-span-5">
            <Reveal delay={0.3} yOffset={32}>
              <div className="relative">
                {/* Decorative background offset frame */}
                <div className="absolute -inset-2.5 border border-gold/25 rounded-[2px] -z-10 translate-x-2 translate-y-2 pointer-events-none" />

                {site.heroVideo ? (
                  <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-[2px] border border-gold/40">
                    <video
                      src={site.heroVideo}
                      poster={site.heroPoster || undefined}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <PlaceholderImage
                    label="Asha Celebration Venue Grounds"
                    sublabel={isHi ? "विवाह लॉन · पार्टी लॉन · होटल" : "Marriage Lawn · Party Lawn · Hotel"}
                    aspectRatio="aspect-[4/3] sm:aspect-[5/4]"
                    className="shadow-sm"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

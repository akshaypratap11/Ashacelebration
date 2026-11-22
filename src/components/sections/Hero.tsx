import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { QuickCheck } from "./QuickCheck";
import { hero, site, pick, type Locale } from "@/data/site-content";
import { cn } from "@/lib/utils";

export function Hero({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-maroon-dark text-ivory">
      {/* Background */}
      <div className="absolute inset-0">
        {site.heroVideo ? (
          <video
            className="h-full w-full object-cover"
            src={site.heroVideo}
            poster={site.heroPoster || undefined}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
        ) : site.heroPoster ? (
          <Image
            src={site.heroPoster}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <PlaceholderImage
            label="Hero photo coming soon"
            ratio="16/9"
            className="h-full !aspect-auto opacity-20"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark via-maroon-dark/65 to-maroon-dark/30" />
      </div>

      {/* Copy */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-12 pt-40 md:px-8 md:pt-48">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.24em] text-gold-light">
          {pick(hero.eyebrow, locale)}
        </p>

        <h1
          className={cn(
            "max-w-5xl font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.75rem] font-normal tracking-[-0.02em] text-ivory",
            isHi ? "leading-[1.08]" : "leading-[0.92]"
          )}
        >
          {pick(hero.titleBefore, locale)}{" "}
          <em className="italic font-normal text-gold-light">
            {pick(hero.titleAccent, locale)}
          </em>{" "}
          {pick(hero.titleAfter, locale)}
        </h1>

        <p className="mt-6 max-w-xl text-base sm:text-lg md:text-xl font-light text-ivory/80 leading-relaxed">
          {pick(hero.sub, locale)}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Button
            href="/booking"
            variant="primary"
            className="!bg-gold !text-maroon-dark hover:!bg-gold-light font-medium"
          >
            {isHi ? "तारीख़ देखें" : "Check Dates"}
          </Button>
          <Button
            href="/plan-your-event"
            variant="ghost"
            className="!text-ivory/90 hover:!text-gold-light hover:!bg-transparent px-2"
          >
            {isHi ? "इवेंट प्लान करें →" : "Plan Your Event →"}
          </Button>
        </div>
      </div>

      {/* Quick Availability Bar (contains the 1 gold hairline for this section) */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-10 md:px-8 md:pb-12">
        <QuickCheck locale={locale} />
      </div>
    </section>
  );
}

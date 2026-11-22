import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { QuickCheck } from "./QuickCheck";
import { hero, site, pick, type Locale } from "@/data/site-content";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-maroon-dark text-ivory">
      {/* Background */}
      <div className="absolute inset-0">
        {site.heroVideo ? (
          <video
            className="h-full w-full object-cover"
            src={site.heroVideo}
            poster={site.heroPoster || undefined}
            muted loop playsInline autoPlay preload="metadata"
          />
        ) : site.heroPoster ? (
          <Image src={site.heroPoster} alt="" fill priority sizes="100vw" className="object-cover" />
        ) : (
          <PlaceholderImage label="Hero photo coming soon" ratio="16/9" className="h-full !aspect-auto opacity-30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark via-maroon-dark/60 to-maroon-dark/30" />
      </div>

      {/* Copy */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-10 pt-40 md:px-8">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
          {pick(hero.eyebrow, locale)}
        </p>
        <h1 className="max-w-4xl font-serif text-display">
          {pick(hero.titleBefore, locale)}{" "}
          <em className="text-gold-light">{pick(hero.titleAccent, locale)}</em>{" "}
          {pick(hero.titleAfter, locale)}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ivory/80">{pick(hero.sub, locale)}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/booking" variant="primary" className="!bg-gold !text-maroon-dark hover:!bg-gold-light">
            {locale === "hi" ? "तारीख़ देखें" : "Check Dates"}
          </Button>
          <Button href="/plan-your-event" variant="outline" className="!text-ivory !border-ivory/40">
            {locale === "hi" ? "इवेंट प्लान करें" : "Plan Your Event"}
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-8 md:px-8">
        <QuickCheck locale={locale} />
      </div>
    </section>
  );
}

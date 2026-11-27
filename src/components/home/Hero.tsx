import Image from "next/image";
import { Heart, PartyPopper, BedDouble } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { home, site, pick, type Locale } from "@/data/site-content";

const ICONS = { heart: Heart, party: PartyPopper, bed: BedDouble } as const;

export function Hero({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="relative overflow-hidden bg-white">
      {/* responsive curve mask */}
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id="hero-curve" clipPathUnits="objectBoundingBox">
            <path d="M0.34,0 C0.08,0.22 0.36,0.55 0,1 L1,1 L1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-20">
        <div className="md:max-w-[52%]">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-sm">
            <span aria-hidden className="text-accent">★</span> {pick(home.badge, locale)}
          </span>

          <h1 className="mt-6 font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[1.02]">
            {site.name}
          </h1>
          <p className="mt-2 font-serif text-[clamp(1.5rem,3vw,2.5rem)]">{pick(home.subtitle, locale)}</p>
          <p className="mt-5 max-w-md text-lg text-ink/75">{pick(home.text, locale)}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/plan-your-event">{hi ? "इवेंट बुक करें" : "Book Your Event"}</Button>
            <Button href="/hotel" variant="outline" arrow={false}>{hi ? "कमरे देखें" : "Explore Rooms"}</Button>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {home.features.map((f, i) => {
              const Icon = ICONS[f.icon as keyof typeof ICONS];
              return (
                <li key={i} className={`flex items-center gap-3 ${i > 0 ? "sm:border-l sm:border-black/15 sm:pl-5" : ""}`}>
                  <Icon className="h-7 w-7 shrink-0 text-brand" aria-hidden />
                  <span className="text-sm leading-snug">{pick(f.label, locale)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Right image */}
      <div className="relative h-72 w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[56%] md:[clip-path:url(#hero-curve)]">
        {site.heroPoster ? (
          <Image src={site.heroPoster} alt="" fill priority sizes="(min-width:768px) 56vw, 100vw" className="object-cover" />
        ) : (
          <PlaceholderImage label={hi ? "मुख्य फ़ोटो जल्द" : "Hero photo coming soon"} className="!aspect-auto h-full !border-0" />
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent" />
      </div>
    </section>
  );
}

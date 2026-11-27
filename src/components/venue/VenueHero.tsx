import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";
import { isPlaceholder, pick, type Locale, type Venue } from "@/data/site-content";

export function VenueHero({ v, locale }: { v: Venue; locale: Locale }) {
  const hi = locale === "hi";
  const facts = v.facts.filter((f) => !isPlaceholder(f.value));
  const venueImage =
    v.slug === "marriage-lawn"
      ? "/images/venues/marriage-lawn.jpg"
      : "/images/venues/party-lawn.jpg";

  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div className="absolute inset-0 opacity-40">
        <Image
          src={venueImage}
          alt={pick(v.name, locale)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand via-brand/70 to-brand/30" />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/70">
          <Link href="/" className="hover:text-white">
            {hi ? "होम" : "Home"}
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <span aria-current="page" className="text-white">
            {pick(v.name, locale)}
          </span>
        </nav>
        <h1 className="mt-8 max-w-3xl font-serif text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.03]">
          {pick(v.name, locale)}
        </h1>
        <p className="mt-3 text-lg text-white/80 md:text-xl">{pick(v.tagline, locale)}</p>

        {facts.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-3">
            {facts.map((f, i) => (
              <li key={i} className="rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm">
                <span className="text-white/60">{pick(f.label, locale)}: </span>
                {f.value}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

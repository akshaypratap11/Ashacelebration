import Image from "next/image";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { moments, pick, type Locale } from "@/data/site-content";

export function Moments({ locale }: { locale: Locale }) {
  return (
    <section className="bg-ivory-dark py-20 md:py-28" aria-label="Moments">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
          {locale === "hi" ? "अनुभव" : "The experience"}
        </p>
      </div>
      <ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-1280px)/2))]">
        {moments.map((m, i) => (
          <li key={i} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[30%]">
            {m.image ? (
              <Image
                src={m.image}
                alt={pick(m.label, locale)}
                width={700}
                height={900}
                className="aspect-[4/5] w-full object-cover"
                sizes="(min-width:1024px) 30vw, 78vw"
              />
            ) : (
              <PlaceholderImage label={pick(m.label, locale)} ratio="4/5" />
            )}
            <p className="mt-3 font-serif text-xl text-maroon">{pick(m.label, locale)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

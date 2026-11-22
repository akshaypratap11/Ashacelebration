import Image from "next/image";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { moments, pick, type Locale } from "@/data/site-content";

export function Moments({ locale }: { locale: Locale }) {
  return (
    <section
      className="bg-ivory-dark py-28 md:py-40 lg:py-44 border-t border-gold/20"
      aria-label="Moments"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 mb-8 sm:mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
          {locale === "hi" ? "अनुभव" : "The experience"}
        </p>
      </div>
      <ul className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:px-[max(2rem,calc((100vw-1280px)/2))]">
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
            <p className="mt-4 font-serif text-xl sm:text-2xl text-maroon">
              {pick(m.label, locale)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

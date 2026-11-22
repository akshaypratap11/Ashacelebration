import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { worlds, pick, type Locale } from "@/data/site-content";

export function Worlds({ locale }: { locale: Locale }) {
  const hi = locale === "hi";

  // Desktop staggered editorial layout
  const layout = [
    "md:col-span-6 md:row-span-2",
    "md:col-span-6 md:col-start-7 md:mt-24",
    "md:col-span-6 md:col-start-3 md:-mt-14",
  ];
  const ratios = ["3/4", "4/3", "4/3"];

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-28 md:px-8 md:py-40 lg:py-48 border-t border-gold/20">
      <Reveal>
        <SectionHeading
          eyebrow={hi ? "हमारे तीन संसार" : "Three worlds, one address"}
          title={hi ? "हर मौक़े के लिए एक जगह" : "A place for every occasion"}
        />
      </Reveal>

      <div className="mt-20 grid gap-14 md:grid-cols-12 md:gap-x-10 md:gap-y-6">
        {worlds.map((w, i) => (
          <Reveal key={w.slug} delay={i * 0.1} className={layout[i]}>
            <Link href={`/${w.slug}`} className="group block">
              <div className="relative">
                {/* Image */}
                <div className="overflow-hidden">
                  {w.image ? (
                    <Image
                      src={w.image}
                      alt={pick(w.title, locale)}
                      width={900}
                      height={1200}
                      sizes="(min-width:768px) 45vw, 100vw"
                      className="w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                      style={{ aspectRatio: ratios[i] }}
                    />
                  ) : (
                    <PlaceholderImage label={pick(w.title, locale)} ratio={ratios[i]} />
                  )}
                </div>

                {/* Overlapping text: slightly overlaps the bottom edge of the image */}
                <div className="relative -mt-8 sm:-mt-12 ml-4 sm:ml-8 z-10 flex items-start gap-4 sm:gap-5 pr-4">
                  <span className="font-serif text-5xl sm:text-6xl md:text-7xl leading-none text-gold select-none">
                    0{i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-maroon">
                      {pick(w.title, locale)}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm sm:text-base text-ink/75 leading-relaxed">
                      {pick(w.text, locale)}
                    </p>
                    <span className="mt-3.5 inline-block text-xs uppercase tracking-[0.16em] font-medium text-maroon underline decoration-gold/60 underline-offset-8 transition group-hover:translate-x-1">
                      {hi ? "और देखें →" : "Explore →"}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

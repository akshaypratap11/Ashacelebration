import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { worlds, pick, type Locale } from "@/data/site-content";

export function Worlds({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  // Desktop par alag-alag size aur offset, taaki "template" na lage
  const layout = [
    "md:col-span-6 md:row-span-2",
    "md:col-span-6 md:col-start-7 md:mt-24",
    "md:col-span-5 md:col-start-2 md:-mt-8",
  ];
  const ratios = ["3/4", "4/3", "4/3"];

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-32">
      <Reveal>
        <SectionHeading
          eyebrow={hi ? "हमारे तीन संसार" : "Three worlds, one address"}
          title={hi ? "हर मौक़े के लिए एक जगह" : "A place for every occasion"}
        />
      </Reveal>

      <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-4">
        {worlds.map((w, i) => (
          <Reveal key={w.slug} delay={i * 0.1} className={layout[i]}>
            <Link href={`/${w.slug}`} className="group block">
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
              <div className="mt-5 flex items-start gap-5">
                <span className="font-serif text-5xl leading-none text-gold">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-3xl text-maroon">{pick(w.title, locale)}</h3>
                  <p className="mt-2 max-w-sm text-ink/70">{pick(w.text, locale)}</p>
                  <span className="mt-3 inline-block text-sm font-medium text-maroon underline decoration-gold underline-offset-8 transition group-hover:translate-x-1">
                    {hi ? "और देखें →" : "Explore →"}
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { hasReal, realOnly, pick, type Locale, type Venue } from "@/data/site-content";

export function Packages({ v, locale }: { v: Venue; locale: Locale }) {
  const hi = locale === "hi";
  if (!hasReal(v.packages)) return null;
  return (
    <section className="bg-brand-soft py-14 md:py-20" aria-label="Packages">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]">
          <span className="h-px w-5 bg-brand" /> {hi ? "पैकेज" : "Packages"}
        </p>
        <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">
          {hi ? "अपने बजट के अनुसार चुनें" : "Choose what fits your day"}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {realOnly(v.packages).map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article
                className={`flex h-full flex-col rounded-3xl p-8 ${
                  p.highlight ? "bg-brand text-white" : "bg-white"
                }`}
              >
                <h3 className="font-serif text-2xl font-semibold">{pick(p.name, locale)}</h3>
                <p className="mt-4 font-serif text-4xl">{p.price}</p>
                <p className={`text-sm ${p.highlight ? "text-white/70" : "text-ink/60"}`}>
                  {pick(p.unit, locale)}
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.inclusions.map((inc, k) => (
                    <li key={k} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      {pick(inc, locale)}
                    </li>
                  ))}
                </ul>
                <Button href="/plan-your-event" variant={p.highlight ? "light" : "dark"} className="mt-8">
                  {hi ? "यह चुनें" : "Select"}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

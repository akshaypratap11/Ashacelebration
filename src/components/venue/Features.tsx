import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { hasReal, realOnly, pick, type Locale, type Venue } from "@/data/site-content";

export function Features({ v, locale }: { v: Venue; locale: Locale }) {
  const hi = locale === "hi";
  return (
    <div>
      <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">{pick(v.name, locale)}</h2>
      <p className="mt-4 max-w-2xl text-ink/75">{pick(v.intro, locale)}</p>

      {hasReal(v.features) && (
        <>
          <p className="mt-12 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]">
            <span className="h-px w-5 bg-brand" /> {hi ? "विशेषताएँ" : "Highlights"}
          </p>
          <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {realOnly(v.features).map((f, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <li className="flex gap-4">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft">
                    <Check className="h-4 w-4 text-brand" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-medium">{pick(f.title, locale)}</h3>
                    <p className="mt-1 text-sm text-ink/70">{pick(f.text, locale)}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

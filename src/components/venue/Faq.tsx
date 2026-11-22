import { Plus } from "lucide-react";
import { hasReal, realOnly, pick, type Locale, type Venue } from "@/data/site-content";

export function Faq({ v, locale }: { v: Venue; locale: Locale }) {
  if (!hasReal(v.faqs)) return null;
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 md:py-20" aria-label="FAQ">
      <h2 className="text-center font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">
        {locale === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently asked questions"}
      </h2>
      <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
        {realOnly(v.faqs).map((f, i) => (
          <details key={i} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {pick(f.q, locale)}
              <Plus className="h-5 w-5 shrink-0 transition group-open:rotate-45" aria-hidden />
            </summary>
            <p className="mt-3 text-ink/75">{pick(f.a, locale)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

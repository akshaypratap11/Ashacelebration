import { Heart, Star, Smile, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { trust, pick, type Locale } from "@/data/site-content";

const ICONS = { heart: Heart, star: Star, smile: Smile } as const;

export function TrustStrip({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="bg-brand-soft">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-5 py-8 md:flex-row md:px-8">
        {trust.length > 0 && (
          <ul className="flex flex-1 flex-wrap items-center gap-x-10 gap-y-4">
            {trust.map((t, i) => {
              const Icon = ICONS[t.icon];
              return (
                <li key={i} className={`flex items-center gap-3 ${i > 0 ? "md:border-l md:border-black/20 md:pl-10" : ""}`}>
                  <Icon className="h-6 w-6" aria-hidden /> <span>{pick(t.label, locale)}</span>
                </li>
              );
            })}
          </ul>
        )}
        <Button href="/plan-your-event" className={trust.length === 0 ? "mx-auto" : "md:ml-auto"}>
          <CalendarDays className="h-5 w-5" aria-hidden />
          {hi ? "अपना ख़ास दिन तय करें" : "Plan Your Special Day with Us"}
        </Button>
      </div>
    </section>
  );
}

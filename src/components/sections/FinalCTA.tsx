import { Button } from "@/components/ui/Button";
import { site, isPlaceholder, type Locale } from "@/data/site-content";

export function FinalCTA({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const showWA = !isPlaceholder(site.whatsapp);

  return (
    <section className="bg-maroon-dark py-32 text-center text-ivory md:py-44 lg:py-52 border-t border-gold/20">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.08] tracking-tight">
          {hi ? "आइए, आपका " : "Let’s plan "}
          <em className="text-gold-light italic font-normal">
            {hi ? "ख़ास दिन" : "your day"}
          </em>
          {hi ? " साथ सजाएँ" : ""}
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <Button
            href="/plan-your-event"
            className="!bg-gold !text-maroon-dark hover:!bg-gold-light font-medium"
          >
            {hi ? "तारीख़ देखें" : "Check Dates"}
          </Button>
          {showWA && (
            <a
              href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory/80 hover:text-gold-light transition"
            >
              WhatsApp →
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

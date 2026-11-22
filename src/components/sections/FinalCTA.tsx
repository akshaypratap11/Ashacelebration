import { Button } from "@/components/ui/Button";
import { site, isPlaceholder, type Locale } from "@/data/site-content";

export function FinalCTA({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const showWA = !isPlaceholder(site.whatsapp);

  return (
    <section className="bg-maroon-dark py-24 text-center text-ivory md:py-36">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="font-serif text-h2">
          {hi ? "आइए, आपका " : "Let’s plan "}
          <em className="text-gold-light">{hi ? "ख़ास दिन" : "your day"}</em>
          {hi ? " साथ सजाएँ" : ""}
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button
            href="/booking"
            className="!bg-gold !text-maroon-dark hover:!bg-gold-light"
          >
            {hi ? "तारीख़ देखें" : "Check Dates"}
          </Button>
          {showWA && (
            <a
              href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border border-ivory/40 px-7 py-3.5 text-sm transition hover:bg-ivory/10"
            >
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

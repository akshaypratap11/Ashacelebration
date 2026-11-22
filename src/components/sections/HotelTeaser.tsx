import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/data/site-content";

export function HotelTeaser({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const inp =
    "w-full border-b border-gold/30 bg-transparent px-0 py-2.5 text-sm md:text-base text-ink outline-none focus:border-maroon transition rounded-none";
  const actionPath = locale === "hi" ? "/hi/hotel" : "/hotel";

  return (
    <section className="mx-auto grid max-w-[1280px] items-center gap-14 lg:gap-20 px-5 py-28 md:px-8 md:py-40 lg:py-48 border-t border-gold/20 md:grid-cols-2">
      <Reveal>
        <PlaceholderImage label={hi ? "होटल की तस्वीर" : "Hotel photo"} ratio="4/5" />
      </Reveal>
      <Reveal delay={0.1}>
        <SectionHeading
          eyebrow={hi ? "आवास" : "Stay with us"}
          title={hi ? "मेहमानों के लिए आरामदायक कमरे" : "Rooms your guests will remember"}
          align="left"
        />
        <form action={actionPath} method="get" className="mt-10 grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-ink/60 font-medium">
              {hi ? "चेक-इन" : "Check-in"}
            </span>
            <input type="date" name="checkIn" className={inp} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-ink/60 font-medium">
              {hi ? "चेक-आउट" : "Check-out"}
            </span>
            <input type="date" name="checkOut" className={inp} />
          </label>
          <label className="sm:col-span-2 block">
            <span className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-ink/60 font-medium">
              {hi ? "मेहमान" : "Guests"}
            </span>
            <input
              type="number"
              name="guests"
              min={1}
              defaultValue={2}
              className={inp}
            />
          </label>
          <button className="min-h-[46px] bg-maroon px-8 py-3 text-xs uppercase tracking-[0.16em] text-ivory font-medium transition hover:bg-maroon-dark sm:col-span-2 mt-2">
            {hi ? "कमरे देखें" : "Search rooms"}
          </button>
        </form>
      </Reveal>
    </section>
  );
}

import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/data/site-content";

export function HotelTeaser({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const inp =
    "w-full border border-gold/40 bg-ivory px-4 py-3 outline-none focus-visible:border-maroon";
  const actionPath = locale === "hi" ? "/hi/hotel" : "/hotel";

  return (
    <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-32">
      <Reveal>
        <PlaceholderImage label={hi ? "होटल की तस्वीर" : "Hotel photo"} ratio="4/5" />
      </Reveal>
      <Reveal delay={0.1}>
        <SectionHeading
          eyebrow={hi ? "आवास" : "Stay with us"}
          title={hi ? "मेहमानों के लिए आरामदायक कमरे" : "Rooms your guests will remember"}
          align="left"
        />
        <form action={actionPath} method="get" className="mt-8 grid gap-3 sm:grid-cols-2">
          <label>
            <span className="mb-1 block text-xs uppercase tracking-widest text-ink/60">
              {hi ? "चेक-इन" : "Check-in"}
            </span>
            <input type="date" name="checkIn" className={inp} />
          </label>
          <label>
            <span className="mb-1 block text-xs uppercase tracking-widest text-ink/60">
              {hi ? "चेक-आउट" : "Check-out"}
            </span>
            <input type="date" name="checkOut" className={inp} />
          </label>
          <label className="sm:col-span-2">
            <span className="mb-1 block text-xs uppercase tracking-widest text-ink/60">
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
          <button className="min-h-12 bg-maroon px-7 text-ivory transition hover:bg-maroon-dark sm:col-span-2 font-medium">
            {hi ? "कमरे देखें" : "Search rooms"}
          </button>
        </form>
      </Reveal>
    </section>
  );
}

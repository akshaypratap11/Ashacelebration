import Image from "next/image";
import { Heart, Cake, Briefcase, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { home, pick, type Locale } from "@/data/site-content";

const ICONS = { heart: Heart, cake: Cake, brief: Briefcase, users: Users } as const;

export function Services({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const s = home.services, st = home.stay;
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20">
      <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1px_0.9fr_1.4fr]">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]">
            <span className="h-px w-5 bg-brand" /> {pick(s.eyebrow, locale)}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">{pick(s.title, locale)}</h2>
          <p className="mt-4 text-ink/75">{pick(s.text, locale)}</p>
          <Button href="/marriage-lawn" className="mt-6">{hi ? "सभी सेवाएँ" : "View All Services"}</Button>
        </Reveal>

        <span aria-hidden className="hidden bg-black/15 lg:block" />

        <Reveal delay={0.08}>
          <ul className="grid gap-3">
            {s.items.map((it, i) => {
              const Icon = ICONS[it.icon as keyof typeof ICONS];
              return (
                <li key={i} className="flex items-center gap-4 rounded-2xl bg-brand-soft px-5 py-4 transition hover:translate-x-1">
                  <Icon className="h-6 w-6 text-brand" aria-hidden />
                  <span className="text-[15px]">{pick(it.label, locale)}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="relative flex h-full min-h-[320px] overflow-hidden rounded-3xl bg-brand text-white">
            <div className="absolute inset-y-0 right-0 w-3/5">
              {st.image
                ? <Image src={st.image} alt="" fill sizes="30vw" className="object-cover" />
                : <PlaceholderImage label={hi ? "फ़ोटो जल्द" : "Photo coming soon"} className="!aspect-auto h-full !border-0 !bg-white/10 [&_span]:!text-white/70" />}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand via-brand/60 to-transparent" />
            </div>
            <div className="relative z-10 flex max-w-[60%] flex-col justify-center p-7 md:p-9">
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em]">
                <span className="h-px w-5 bg-white" /> {pick(st.eyebrow, locale)}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight">{pick(st.title, locale)}</h3>
              <p className="mt-3 text-sm text-white/80">{pick(st.text, locale)}</p>
              <Button href="/hotel" variant="light" className="mt-6 self-start !min-h-10 !px-5 !text-sm">
                {hi ? "देखें" : "Explore"}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

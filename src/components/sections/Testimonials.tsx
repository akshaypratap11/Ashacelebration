"use client";

import { useState } from "react";
import { testimonials, pick, type Locale } from "@/data/site-content";

export function Testimonials({ locale }: { locale: Locale }) {
  const [i, setI] = useState(0);
  if (testimonials.length === 0) return null; // fake reviews kabhi nahi

  const t = testimonials[i];

  return (
    <section className="bg-ivory-dark py-24 md:py-36">
      <figure className="mx-auto max-w-4xl px-5 text-center">
        <span aria-hidden className="font-serif text-8xl leading-none text-gold">
          “
        </span>
        <blockquote className="font-serif text-3xl italic leading-snug text-maroon md:text-5xl">
          {pick(t.quote, locale)}
        </blockquote>
        <figcaption className="mt-8 text-sm uppercase tracking-widest text-ink/70">
          {t.name} · {pick(t.event, locale)}
        </figcaption>
        {testimonials.length > 1 && (
          <div className="mt-8 flex justify-center gap-2" role="tablist">
            {testimonials.map((_, k) => (
              <button
                key={k}
                role="tab"
                aria-selected={k === i}
                aria-label={`Review ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-2 w-8 transition ${k === i ? "bg-maroon" : "bg-gold/40"}`}
              />
            ))}
          </div>
        )}
      </figure>
    </section>
  );
}

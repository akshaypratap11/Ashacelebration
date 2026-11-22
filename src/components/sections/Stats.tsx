"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { stats, pick, type Locale } from "@/data/site-content";

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now(),
      dur = 1600;
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function Stats({ locale }: { locale: Locale }) {
  if (stats.length === 0) return null; // asli data nahi to section hi nahi

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-8">
      <dl className="grid grid-cols-2 border-y border-gold/40 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className="border-gold/30 px-4 py-10 text-center md:border-l first:md:border-l-0"
          >
            <dt className="order-2 mt-2 text-sm uppercase tracking-widest text-ink/60">
              {pick(s.label, locale)}
            </dt>
            <dd className="font-serif text-5xl text-maroon md:text-6xl">
              <Count to={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

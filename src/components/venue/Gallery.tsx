"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { PREVIEW, pick, type Locale, type Venue } from "@/data/site-content";

const CATS = {
  all: { en: "All", hi: "सभी" },
  decor: { en: "Decor", hi: "सजावट" },
  stage: { en: "Stage", hi: "मंच" },
  dining: { en: "Dining", hi: "भोजन" },
  events: { en: "Events", hi: "आयोजन" },
} as const;

export function Gallery({ v, locale }: { v: Venue; locale: Locale }) {
  const [cat, setCat] = useState<keyof typeof CATS>("all");
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const hi = locale === "hi";

  const items = v.gallery.length
    ? v.gallery.filter((g) => cat === "all" || g.category === cat)
    : PREVIEW
    ? Array.from({ length: 6 }, () => null)
    : [];

  useEffect(() => {
    if (open === null) dlg.current?.close();
    else dlg.current?.showModal();
  }, [open]);

  if (items.length === 0) return null;
  const spans = ["row-span-2", "", "", "row-span-2", "", ""];

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20" aria-label="Gallery">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">
          {hi ? "गैलरी" : "Gallery"}
        </h2>
        {v.gallery.length > 0 && (
          <div className="flex flex-wrap gap-2" role="tablist">
            {(Object.keys(CATS) as (keyof typeof CATS)[]).map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={cat === k}
                onClick={() => setCat(k)}
                className={`min-h-10 rounded-full px-5 text-sm transition ${
                  cat === k ? "bg-brand text-white" : "bg-brand-soft hover:bg-brand/10"
                }`}
              >
                {pick(CATS[k], locale)}
              </button>
            ))}
          </div>
        )}
      </div>

      <ul className="mt-8 grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-3">
        {items.map((g, i) => (
          <li key={i} className={`overflow-hidden rounded-2xl ${spans[i % spans.length]}`}>
            {g ? (
              <button onClick={() => setOpen(i)} className="group relative block h-full w-full">
                <Image
                  src={g.src}
                  alt={pick(g.alt, locale)}
                  fill
                  sizes="(min-width:768px) 33vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </button>
            ) : (
              <PlaceholderImage label={hi ? "फ़ोटो जल्द" : "Photo coming soon"} className="!aspect-auto h-full" />
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        className="m-auto max-h-[92vh] max-w-[92vw] rounded-2xl bg-transparent p-0 backdrop:bg-black/80"
      >
        {open !== null && items[open] && (
          <div className="relative">
            <Image
              src={items[open]!.src}
              alt={pick(items[open]!.alt, locale)}
              width={1600}
              height={1066}
              className="max-h-[88vh] w-auto rounded-2xl object-contain"
            />
            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}

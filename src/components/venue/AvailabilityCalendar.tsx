"use client";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale, Venue } from "@/data/site-content";

type Slot = "DAY" | "NIGHT" | "FULL_DAY";
const key = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

export function AvailabilityCalendar({
  v,
  locale,
  onPick,
}: {
  v: Venue;
  locale: Locale;
  onPick?: (date: string) => void;
}) {
  const hi = locale === "hi";
  const [cursor, setCursor] = useState(() => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), 1);
  });
  const [selected, setSelected] = useState<string | null>(null);
  const todayKey = key(new Date());

  const days = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const count = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    return [
      ...Array(first.getDay()).fill(null),
      ...Array.from(
        { length: count },
        (_, i) => new Date(cursor.getFullYear(), cursor.getMonth(), i + 1)
      ),
    ];
  }, [cursor]);

  const status = (k: string): "free" | "partial" | "booked" | "past" => {
    if (k < todayKey) return "past";
    const s: Slot[] = v.booked[k] ?? [];
    if (s.includes("FULL_DAY") || (s.includes("DAY") && s.includes("NIGHT"))) return "booked";
    return s.length ? "partial" : "free";
  };

  const monthName = cursor.toLocaleDateString(hi ? "hi-IN" : "en-IN", {
    month: "long",
    year: "numeric",
  });
  const wd = hi
    ? ["र", "सो", "मं", "बु", "गु", "शु", "श"]
    : ["S", "M", "T", "W", "T", "F", "S"];
  const cls = {
    free: "hover:bg-brand-soft",
    partial: "bg-accent/20",
    booked: "bg-brand/10 text-ink/30 line-through",
    past: "text-ink/25",
  };

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-5 md:p-7">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold">{monthName}</h3>
        <div className="flex gap-2">
          <button
            aria-label="Previous month"
            className="grid h-10 w-10 place-items-center rounded-full border border-black/15"
            onClick={() =>
              setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))
            }
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            aria-label="Next month"
            className="grid h-10 w-10 place-items-center rounded-full border border-black/15"
            onClick={() =>
              setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))
            }
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs text-ink/50">
        {wd.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          if (!d) return <span key={i} />;
          const k = key(d),
            s = status(k),
            disabled = s === "booked" || s === "past";
          return (
            <button
              key={k}
              disabled={disabled}
              aria-pressed={selected === k}
              onClick={() => {
                setSelected(k);
                onPick?.(k);
              }}
              className={`aspect-square rounded-xl text-sm transition ${cls[s]} ${
                selected === k ? "!bg-brand !text-white" : ""
              }`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink/70">
        <li className="flex items-center gap-2">
          <i className="h-3 w-3 rounded bg-white ring-1 ring-black/20" />
          {hi ? "उपलब्ध" : "Available"}
        </li>
        <li className="flex items-center gap-2">
          <i className="h-3 w-3 rounded bg-accent/30" />
          {hi ? "एक स्लॉट बुक" : "One slot booked"}
        </li>
        <li className="flex items-center gap-2">
          <i className="h-3 w-3 rounded bg-brand/15" />
          {hi ? "बुक" : "Booked"}
        </li>
      </ul>
    </div>
  );
}
